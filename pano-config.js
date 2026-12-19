/* Rooms and adjacency verified against the user's Maharshi 106 original model:
   github.com/sidnayak2007/maharshi-106-optimized — src/architecture.js and src/main.js.
   Coordinates are from that model, not site-measured architectural dimensions. */
export const PANO = {
  "living": {
    "title": "Living room",
    "file": "living",
    "src": "geometry-photo/living.webp",
    "yaw": 65,
    "links": [
      [
        "entry",
        -139,
        -19,
        "Entrance"
      ],
      [
        "dining",
        105,
        -18,
        "Dining room"
      ],
      [
        "hall",
        22,
        -18,
        "Rear passage"
      ],
      [
        "alcove",
        49,
        -18,
        "Pooja alcove"
      ]
    ]
  },
  "dining": {
    "title": "Dining room",
    "file": "dining",
    "src": "geometry-photo/dining.webp",
    "yaw": 85,
    "links": [
      [
        "arch",
        -101,
        -29,
        "Living room"
      ],
      [
        "kitchen",
        154,
        -28,
        "Kitchen"
      ]
    ]
  },
  "kitchen": {
    "title": "Kitchen",
    "file": "kitchen",
    "src": "geometry-photo/kitchen.webp",
    "yaw": 175,
    "links": [
      [
        "dining",
        -10,
        -37,
        "Dining room"
      ]
    ]
  },
  "hall": {
    "title": "Rear passage",
    "file": "passage",
    "src": "geometry-photo/passage.webp",
    "yaw": 0,
    "links": [
      [
        "arch",
        179,
        -35,
        "Living room"
      ],
      [
        "bedroom-one",
        84,
        -34,
        "Master bedroom"
      ],
      [
        "bedroom-two",
        -94,
        -34,
        "West bedroom"
      ],
      [
        "bath-two",
        -17,
        -34,
        "Common bathroom"
      ]
    ]
  },
  "bedroom-one": {
    "title": "Master bedroom",
    "file": "master",
    "src": "geometry-photo/master.webp",
    "yaw": 83,
    "links": [
      [
        "hall",
        -115,
        -23,
        "Rear passage"
      ],
      [
        "bath-one",
        -179,
        -26,
        "Attached bathroom"
      ]
    ]
  },
  "bedroom-two": {
    "title": "West bedroom",
    "file": "west",
    "src": "geometry-photo/west.webp",
    "yaw": -38,
    "links": [
      [
        "hall",
        130,
        -30,
        "Rear passage"
      ]
    ]
  },
  "bath-two": {
    "title": "Common bathroom",
    "file": "common",
    "src": "geometry-photo/common.webp",
    "yaw": 15,
    "links": [
      [
        "hall",
        179,
        -35,
        "Rear passage"
      ]
    ]
  },
  "bath-one": {
    "title": "Attached bathroom",
    "file": "attached",
    "src": "geometry-photo/attached.webp",
    "yaw": 100,
    "links": [
      [
        "bedroom-one",
        -45,
        -35,
        "Master bedroom"
      ]
    ]
  },
  "alcove": {
    "title": "Pooja alcove",
    "file": "pooja",
    "src": "geometry-photo/pooja.webp",
    "yaw": 88,
    "links": [
      [
        "arch",
        -99,
        -36,
        "Living room"
      ]
    ]
  },
  "entry": {
    "title": "Entrance",
    "file": "entry",
    "src": "geometry-photo/entry.webp",
    "yaw": 90,
    "links": [
      [
        "arch",
        92,
        -33,
        "Living room"
      ],
      [
        "parking",
        179,
        -33,
        "Ground-floor parking"
      ]
    ]
  },
  "parking": {
    "title": "Ground-floor parking",
    "file": "parking",
    "src": "assets/panorama-parking.webp",
    "yaw": -12,
    "links": [
      [
        "entry",
        -12,
        -18,
        "Entrance"
      ]
    ]
  }
};
export const SCENE_PANO={
  entry:'entry', arch:'living', living:'living', dining:'dining', showcase:'dining',
  'kitchen-entry':'kitchen',kitchen:'kitchen',sink:'kitchen','kitchen-overhead':'kitchen',
  hall:'hall','bedroom-one':'bedroom-one','bedroom-one-window':'bedroom-one',
  'bedroom-two':'bedroom-two','bedroom-two-window':'bedroom-two',
  'bath-one':'bath-one',basin:'bath-one','bath-two':'bath-two',alcove:'alcove',parking:'parking'
};
// x/z footprint coordinates from the original walkthrough's architecture module.
export const PLAN=[
  {name:'West bedroom',short:'West bed',id:'bedroom-two',rect:[-3.60,-5.20,-.46,-2.30]},
  {name:'Common bathroom',short:'Bath',id:'bath-two',rect:[-.32,-5.75,.95,-3.65]},
  {name:'Master bedroom',short:'Master bed',id:'bedroom-one',rect:[1.12,-5.40,4.45,-2.26]},
  {name:'Rear passage',short:'Hall',id:'hall',rect:[-.35,-3.65,1.05,-2.20]},
  {name:'Living room',short:'Living',id:'arch',rect:[-2.60,-2.20,1.30,2.35]},
  {name:'Pooja alcove',short:'Pooja',id:'alcove',rect:[1.30,-2.14,2.74,-1.28]},
  {name:'Attached bathroom',short:'Ensuite',id:'bath-one',rect:[2.86,-2.26,4.85,-1.12]},
  {name:'Dining room',short:'Dining',id:'dining',rect:[1.30,-1.10,4.40,1.95]},
  {name:'Kitchen',short:'Kitchen',id:'kitchen-entry',rect:[2.20,1.95,4.95,3.95]},
  {name:'Entrance landing',short:'Entry',id:'entry',rect:[-4.65,-.15,-2.60,2.30]},
];
