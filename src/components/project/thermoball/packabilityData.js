// Content for PackabilityInteractive

// Which products pack each way
export const modes = {
  "Compress": [
    "neoloft",
    "drybag",
    "hoodie"
  ],
  "Flatten": [
    "luci"
  ],
  "Deflate": [
    "luci",
    "neoloft",
    "nike"
  ],
  "Fold": [
    "snowpeak",
    "miyake",
    "pcap",
    "oru"
  ],
  "Articulate": [
    "snowpeak",
    "nemo"
  ],
  "Detach": [
    "nemo"
  ],
  "Roll": [
    "chalk"
  ],
  "Collapse": [
    "chalk",
    "hydaway"
  ],
  "Nest": [
    "canister"
  ]
};

// Words that share a row of products
export const groups = [
  {
    "words": [
      "Compress",
      "Flatten",
      "Deflate"
    ],
    "products": [
      "luci",
      "neoloft",
      "nike",
      "drybag",
      "hoodie"
    ]
  },
  {
    "words": [
      "Fold",
      "Articulate",
      "Detach"
    ],
    "products": [
      "snowpeak",
      "miyake",
      "pcap",
      "oru",
      "nemo"
    ]
  },
  {
    "words": [
      "Roll",
      "Collapse",
      "Nest"
    ],
    "products": [
      "chalk",
      "hydaway",
      "canister"
    ]
  }
];

// "unpacked" outlines the full-size form, which fades out to show the product packed down
export const products = {
  "luci": {
    "width": 185,
    "phoneWidth": 170,
    "brand": "BioLite",
    "name": "Luci Original Color Inflatable Solar Lantern",
    "images": [
      {
        "src": "/img/thermoball-trek-modular/inflatable-solar-lantern-open-and-flatte.png",
        "alt": "Inflatable solar lantern, open and flattened",
        "width": 199,
        "height": 167,
        "displayWidth": 176,
        "unpacked": "0,0 142,0 142,167 0,167",
        "phoneDisplayWidth": 157
      }
    ]
  },
  "neoloft": {
    "width": 334,
    "phoneWidth": 298,
    "brand": "Therm-a-Rest",
    "name": "NeoLoft™ Sleeping Pad",
    "images": [
      {
        "src": "/img/thermoball-trek-modular/sleeping-pad-inflated-and-packed-in-its.png",
        "alt": "Sleeping pad, inflated and packed in its sack",
        "width": 403,
        "height": 177,
        "displayWidth": 332,
        "unpacked": "0,0 285,0 285,177 0,177",
        "phoneDisplayWidth": 296
      }
    ]
  },
  "nike": {
    "width": 253,
    "phoneWidth": 226,
    "brand": "Nike",
    "name": "Therma-FIT Air Milano Jacket",
    "images": [
      {
        "src": "/img/thermoball-trek-modular/inflatable-jacket-and-its-air-instructio.png",
        "alt": "Inflatable jacket and its air instructions label",
        "width": 314,
        "height": 196,
        "displayWidth": 252,
        "phoneDisplayWidth": 224
      }
    ]
  },
  "drybag": {
    "width": 179,
    "phoneWidth": 170,
    "brand": "Sea to Summit",
    "name": "Evac Lightweight Compression Dry Bag",
    "images": [
      {
        "src": "/img/thermoball-trek-modular/compression-dry-bag-full-and-compressed.png",
        "alt": "Compression dry bag, full and compressed",
        "width": 161,
        "height": 200,
        "displayWidth": 137,
        "unpacked": "40,0 161,0 161,200 100,200 104,190 108,182 107,170 111,158 111,142 105,128 107,112 102,101 88,93 70,90 40,89",
        "phoneDisplayWidth": 122
      }
    ]
  },
  "hoodie": {
    "width": 296,
    "phoneWidth": 264,
    "brand": "REI Co-op",
    "name": "Microtrek Insulated Hoodie",
    "images": [
      {
        "src": "/img/thermoball-trek-modular/insulated-hoodie.png",
        "alt": "Insulated hoodie",
        "width": 248,
        "height": 285,
        "displayWidth": 137,
        "unpacked": "0,0 248,0 248,285 0,285",
        "phoneDisplayWidth": 122
      },
      {
        "src": "/img/thermoball-trek-modular/hoodie-packed-into-its-own-pocket.png",
        "alt": "Hoodie packed into its own pocket",
        "width": 242,
        "height": 241,
        "displayWidth": 147,
        "phoneDisplayWidth": 131
      }
    ]
  },
  "snowpeak": {
    "width": 215,
    "phoneWidth": 192,
    "brand": "Snow Peak",
    "name": "LiteMax Stove",
    "images": [
      {
        "src": "/img/thermoball-trek-modular/folding-stove-packed-and-open.png",
        "alt": "Folding stove, packed and open",
        "width": 359,
        "height": 229,
        "displayWidth": 215,
        "unpacked": "107,47 113,41 123,46 137,59 155,61 155,0 359,0 359,229 196,229 194,207 188,180 181,150 179,120 178,104 165,93 142,85 125,68 109,54",
        "phoneDisplayWidth": 191
      }
    ]
  },
  "miyake": {
    "width": 190,
    "phoneWidth": 170,
    "brand": "Issey Miyake",
    "name": "Recycled Polyester Trunk Pleats Bag",
    "images": [
      {
        "src": "/img/thermoball-trek-modular/pleated-bag-folded-and-open.png",
        "alt": "Pleated bag, folded and open",
        "width": 247,
        "height": 256,
        "displayWidth": 166,
        "unpacked": "78,0 247,0 247,256 78,256",
        "phoneDisplayWidth": 149
      }
    ]
  },
  "pcap": {
    "width": 260,
    "phoneWidth": 232,
    "brand": "Parapack",
    "name": "P-CAP Lite",
    "images": [
      {
        "src": "/img/thermoball-trek-modular/packable-cap-open.png",
        "alt": "Packable cap, open",
        "width": 190,
        "height": 242,
        "displayWidth": 109,
        "unpacked": "0,40 130,40 150,130 156,150 185,163 185,183 160,190 100,202 0,202",
        "phoneDisplayWidth": 97
      },
      {
        "src": "/img/thermoball-trek-modular/cap-packed-into-its-pouch-and-clipped-at.png",
        "alt": "Cap packed into its pouch and clipped at the waist",
        "width": 243,
        "height": 243,
        "displayWidth": 139,
        "phoneDisplayWidth": 124
      }
    ]
  },
  "oru": {
    "width": 323,
    "phoneWidth": 288,
    "brand": "Oru Kayak",
    "name": "Inlet Folding Kayak",
    "images": [
      {
        "src": "/img/thermoball-trek-modular/folding-kayak-open-and-folded-into-its-c.png",
        "alt": "Folding kayak, open and folded into its case",
        "width": 409,
        "height": 128,
        "displayWidth": 323,
        "unpacked": "0,66 25,69 45,72 75,72 95,66 107,57 135,57 155,60 160,53 181,47 182,0 409,0 409,128 0,128",
        "phoneDisplayWidth": 288
      }
    ]
  },
  "nemo": {
    "width": 213,
    "phoneWidth": 190,
    "brand": "NEMO",
    "name": "Moonlite Elite Reclining Backpacking Chair",
    "images": [
      {
        "src": "/img/thermoball-trek-modular/backpacking-chair-open-and-packed.png",
        "alt": "Backpacking chair, open and packed",
        "width": 265,
        "height": 193,
        "displayWidth": 206,
        "unpacked": "0,0 182,0 182,193 0,193",
        "phoneDisplayWidth": 184
      }
    ]
  },
  "chalk": {
    "width": 280,
    "phoneWidth": 250,
    "brand": "Arc'teryx",
    "name": "Aperture Chalk Bag",
    "images": [
      {
        "src": "/img/thermoball-trek-modular/chalk-bag-open-and-being-rolled-closed.png",
        "alt": "Chalk bag, open and being rolled closed",
        "width": 397,
        "height": 255,
        "displayWidth": 279,
        "unpacked": "0,55 100,55 140,90 175,110 175,150 155,172 200,195 228,200 245,202 268,204 273,220 268,240 240,245 227,255 0,255",
        "phoneDisplayWidth": 249
      }
    ]
  },
  "hydaway": {
    "width": 213,
    "phoneWidth": 190,
    "brand": "Hydaway",
    "name": "Collapsible Water Bottle",
    "images": [
      {
        "src": "/img/thermoball-trek-modular/collapsible-bottle-open-and-collapsed.png",
        "alt": "Collapsible bottle, open and collapsed",
        "width": 185,
        "height": 254,
        "displayWidth": 134,
        "unpacked": "0,0 125,0 125,180 108,186 98,198 94,212 97,230 92,254 0,254",
        "phoneDisplayWidth": 119
      }
    ]
  },
  "canister": {
    "width": 213,
    "phoneWidth": 190,
    "brand": "REI Co-op",
    "name": "Traverse Modular Bear Canister",
    "images": [
      {
        "src": "/img/thermoball-trek-modular/modular-bear-canister-apart-and-nested-i.png",
        "alt": "Modular bear canister, apart and nested in its sack",
        "width": 280,
        "height": 267,
        "displayWidth": 193,
        "unpacked": "36,140 40,128 60,121 100,119 125,121 140,128 146,128 146,80 280,80 280,267 36,267",
        "phoneDisplayWidth": 172
      }
    ]
  }
};
