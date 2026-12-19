/* A real perspective projection from a full spherical equirectangular texture.
   No external dependencies, no fake image rotation, no auto-animation. */
const DEG = Math.PI / 180;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const VERT=`
  attribute vec2 aPosition;
  void main(){gl_Position=vec4(aPosition,0.0,1.0);}
`;
const FRAG=`
  precision highp float;
  uniform sampler2D uPanorama;
  uniform vec2 uResolution;
  uniform float uYaw;
  uniform float uPitch;
  uniform float uFov;
  const float PI=3.141592653589793;
  void main(){
    vec2 p=(gl_FragCoord.xy/uResolution)*2.0-1.0;
    float t=tan(uFov*.5);
    vec3 ray=normalize(vec3(p.x*t*uResolution.x/uResolution.y,p.y*t,1.0));
    float cp=cos(uPitch),sp=sin(uPitch);
    ray=vec3(ray.x,ray.y*cp+ray.z*sp,ray.z*cp-ray.y*sp);
    float cy=cos(uYaw),sy=sin(uYaw);
    ray=vec3(ray.x*cy+ray.z*sy,ray.y,ray.z*cy-ray.x*sy);
    float lon=atan(ray.x,ray.z);
    float lat=asin(clamp(ray.y,-1.0,1.0));
    vec2 uv=vec2(fract(.5+lon/(2.0*PI)),.5-lat/PI);
    vec4 color=texture2D(uPanorama,uv);
    /* Blend only the tiny wrap boundary to soften a synthetic panorama seam. */
    float edge=min(uv.x,1.0-uv.x);
    if(edge<.003){
      vec4 seam=(texture2D(uPanorama,vec2(.001,uv.y))+texture2D(uPanorama,vec2(.999,uv.y)))*.5;
      color=mix(seam,color,smoothstep(0.0,.003,edge));
    }
    gl_FragColor=color;
  }
`;
export class PanoramaViewer {
  constructor(canvas,onChange=()=>{}){
    this.canvas=canvas;this.onChange=onChange;this.yaw=0;this.pitch=0;this.fov=72*DEG;this.ready=false;this.request=0;this.dirty=false;this.contextLost=false;
    try{
      this.gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:false,powerPreference:'low-power'});
      if(!this.gl)throw new Error('WebGL unavailable');
      this.setup();
      canvas.addEventListener('webglcontextlost',e=>{
        e.preventDefault();
        const src=this.lastSrc,view={yaw:this.yaw/DEG,pitch:this.pitch/DEG,fov:this.fov/DEG};
        this.initCPU();
        if(src)this.load(src,view).catch(()=>{});
      },{once:true});
    }catch{
      this.initCPU();
    }
  }
  initCPU(){
    // A canvas perspective renderer has the same spherical mapping as the GPU path.
    // Replace the canvas because browsers do not permit switching an active context type.
    const old=this.canvas,next=old.cloneNode(false);
    old.replaceWith(next);this.canvas=next;
    this.gl=null;this.contextLost=false;this.ready=false;
    this.cpu=next.getContext('2d',{alpha:false});
    if(!this.cpu)throw new Error('No supported canvas rendering context.');
    this.rayCache=null;
  }
  loadCPU(img){
    const sample=document.createElement('canvas');sample.width=img.naturalWidth||img.width;sample.height=img.naturalHeight||img.height;
    const ctx=sample.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0);
    const pixels=ctx.getImageData(0,0,sample.width,sample.height);
    this.source={width:sample.width,height:sample.height,pixels:new Uint32Array(pixels.data.buffer)};
  }
  drawCPU(){
    const canvas=this.canvas,ctx=this.cpu,source=this.source;
    if(!source)return;
    const cssW=Math.max(1,canvas.clientWidth),cssH=Math.max(1,canvas.clientHeight);
    // Keep work proportional to a fixed pixel budget so phones can turn smoothly.
    const factor=Math.min(1,Math.sqrt(320000/(cssW*cssH)),1000/cssW,800/cssH);
    const w=Math.max(1,Math.round(cssW*factor)),h=Math.max(1,Math.round(cssH*factor));
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
    const key=w+':'+h+':'+this.fov.toFixed(5);
    if(!this.rayCache||this.rayCache.key!==key){
      const a=new Float32Array(w*h),b=new Float32Array(w*h),c=new Float32Array(w*h);
      const t=Math.tan(this.fov/2),aspect=cssW/cssH;let i=0;
      for(let y=0;y<h;y++){
        const ry=(1-(y+.5)/h*2)*t;
        for(let x=0;x<w;x++,i++){
          const rx=((x+.5)/w*2-1)*t*aspect,den=Math.sqrt(1+rx*rx+ry*ry);
          a[i]=rx/den;b[i]=ry/den;c[i]=1/den;
        }
      }
      this.rayCache={key,a,b,c,frame:ctx.createImageData(w,h)};
    }
    const {a,b,c,frame}=this.rayCache,dest=new Uint32Array(frame.data.buffer);
    const cp=Math.cos(this.pitch),sp=Math.sin(this.pitch),cy=Math.cos(this.yaw),sy=Math.sin(this.yaw),uFactor=source.width/(2*Math.PI),vFactor=source.height/Math.PI;
    const sw=source.width,sh=source.height,pixels=source.pixels;
    for(let i=0;i<dest.length;i++){
      const x=a[i],y=b[i]*cp+c[i]*sp,z=c[i]*cp-b[i]*sp;
      const wx=x*cy+z*sy,wz=z*cy-x*sy;
      let sx=Math.floor(sw*.5+Math.atan2(wx,wz)*uFactor);
      if(sx<0)sx+=sw;else if(sx>=sw)sx-=sw;
      let yy=Math.floor(sh*.5-Math.asin(Math.max(-1,Math.min(1,y)))*vFactor);
      yy=Math.max(0,Math.min(sh-1,yy));
      dest[i]=pixels[yy*sw+sx];
    }
    ctx.putImageData(frame,0,0);
  }
  shader(kind,src){const gl=this.gl,s=gl.createShader(kind);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){const e=gl.getShaderInfoLog(s);gl.deleteShader(s);throw new Error(e)}return s}
  setup(){
    const gl=this.gl,vs=this.shader(gl.VERTEX_SHADER,VERT),fs=this.shader(gl.FRAGMENT_SHADER,FRAG);
    this.program=gl.createProgram();gl.attachShader(this.program,vs);gl.attachShader(this.program,fs);gl.linkProgram(this.program);
    if(!gl.getProgramParameter(this.program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(this.program));
    gl.useProgram(this.program);gl.deleteShader(vs);gl.deleteShader(fs);
    const vertex=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vertex);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const attr=gl.getAttribLocation(this.program,'aPosition');gl.enableVertexAttribArray(attr);gl.vertexAttribPointer(attr,2,gl.FLOAT,false,0,0);
    this.uniforms={};
    for(const n of ['uPanorama','uResolution','uYaw','uPitch','uFov'])this.uniforms[n]=gl.getUniformLocation(this.program,n);
    gl.uniform1i(this.uniforms.uPanorama,0);
    this.texture=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.texture);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([22,25,20,255]));
  }
  async load(src,{yaw=0,pitch=0,fov=72}={}){
    const my=++this.request;this.ready=false;this.lastSrc=src;
    const img=new Image();img.decoding='async';
    await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(new Error('Could not load the 360° panorama.'));img.src=src});
    if(my!==this.request||this.contextLost)return false;
    if(this.cpu){this.loadCPU(img)}else{
      const gl=this.gl;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
    }
    this.yaw=yaw*DEG;this.pitch=clamp(pitch,-89,89)*DEG;this.fov=clamp(fov,28,105)*DEG;this.ready=true;this.render();return true;
  }
  setView(yaw,pitch){this.yaw=yaw;this.pitch=clamp(pitch,-89.5*DEG,89.5*DEG);this.yaw=((this.yaw+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;this.render()}
  turn(dx,dy){const sensitivity=2*Math.tan(this.fov/2)/Math.max(1,this.canvas.clientHeight);this.setView(this.yaw-dx*sensitivity,this.pitch+dy*sensitivity)}
  zoomBy(factor){this.fov=clamp(this.fov/factor,28*DEG,105*DEG);this.render()}
  setFov(fov){this.fov=clamp(fov,28*DEG,105*DEG);this.render()}
  reset(yaw=0,pitch=0,fov=72){this.yaw=yaw*DEG;this.pitch=pitch*DEG;this.fov=fov*DEG;this.render()}
  render(){
    if(!this.ready||this.contextLost)return;
    if(!this.dirty){
      this.dirty=true;
      requestAnimationFrame(()=>{
        this.dirty=false;if(!this.ready||this.contextLost)return;
        if(this.cpu){this.drawCPU();this.onChange(this);return;}
        const canvas=this.canvas,gl=this.gl,dpr=Math.min(1.75,window.devicePixelRatio||1);
        const w=Math.max(1,Math.round(canvas.clientWidth*dpr)),h=Math.max(1,Math.round(canvas.clientHeight*dpr));
        if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
        gl.viewport(0,0,w,h);gl.useProgram(this.program);
        gl.uniform2f(this.uniforms.uResolution,w,h);gl.uniform1f(this.uniforms.uYaw,this.yaw);gl.uniform1f(this.uniforms.uPitch,this.pitch);gl.uniform1f(this.uniforms.uFov,this.fov);
        gl.drawArrays(gl.TRIANGLES,0,3);this.onChange(this);
      });
    }
  }
  /* Project a spherical navigation marker into the same perspective camera. */
  project(yawDeg,pitchDeg){
    const yaw=yawDeg*DEG,pitch=pitchDeg*DEG;
    const v={x:Math.cos(pitch)*Math.sin(yaw),y:Math.sin(pitch),z:Math.cos(pitch)*Math.cos(yaw)};
    const cy=Math.cos(this.yaw),sy=Math.sin(this.yaw),cp=Math.cos(this.pitch),sp=Math.sin(this.pitch);
    const x=v.x*cy-v.z*sy,z=v.x*sy+v.z*cy;
    const y=v.y*cp-z*sp,zz=v.y*sp+z*cp;
    if(zz<=.01)return null;
    const w=this.canvas.clientWidth,h=this.canvas.clientHeight,scale=(h/2)/Math.tan(this.fov/2);
    const sx=w/2+x/zz*scale,sy2=h/2-y/zz*scale;
    if(sx<36||sx>w-36||sy2<65||sy2>h-50)return null;
    return {x:sx,y:sy2};
  }
}
export {DEG};
