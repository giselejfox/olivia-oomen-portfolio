// Content for PackingInteractive: the zones on the pack and the gear shown for each one

export const figure = {
  "src": "/img/thermoball-trek-modular/backpacker-packing-zones.png",
  "alt": "Side view of a backpacker wearing a loaded pack, with the pack divided into color-coded packing zones",
  "width": 755,
  "height": 1309
};

export const shoePath =
  "M126.31 56.79C131.25 56.57 136.11 55.96 138.82 55.22C139.21 55.12 140.54 54.81 141.78 54.54C148.03 53.19 149.01 52.72 149.79 50.66C150.09 49.86 150.24 44.49 150.03 41.51L149.84 38.67L148.84 37.79L147.83 36.90L145.68 28.19C142.25 14.35 141.17 10.50 140.43 9.45C140.21 9.15 139.75 7.96 139.40 6.79C138.35 3.30 138.40 3.32 132.81 4.49C120.33 7.12 112.20 7.08 98.30 4.30C90.74 2.79 88.96 2.30 84.62 0.49C83.02 -0.18 82.94 -0.15 79.64 1.97L76.93 3.70L75.72 3.59C73.97 3.43 72.25 4.15 70.94 5.58C70.41 6.16 69.76 6.68 69.50 6.73C69.24 6.78 68.53 6.92 67.91 7.04C66.31 7.37 61.92 9.59 59.04 11.54C58.72 11.76 58.16 11.94 57.80 11.94C56.90 11.95 56.47 12.21 55.12 13.61C54.01 14.76 53.88 14.84 52.63 15.06C50.14 15.49 42.41 18.32 40.46 19.52C39.43 20.15 39.26 20.20 38.89 19.97C37.57 19.13 37.49 19.12 36.08 19.74C35.23 20.11 34.16 20.39 33.09 20.52C28.46 21.06 24.90 21.95 21.64 23.37C20.61 23.82 20.20 23.88 18.29 23.89C11.50 23.90 3.99 28.05 3.58 32.01C3.49 32.94 3.38 33.16 2.82 33.59C2.07 34.16 1.57 35.54 0.68 39.46C-0.25 43.60 -0.19 43.94 2.03 47.11C2.74 48.13 14.04 52.41 19.29 53.65C21.05 54.07 25.13 54.84 26.53 55.02C33.58 55.92 40.39 56.54 45.82 56.78C50.92 57.00 121.39 57.01 126.31 56.79Z";

export const zones = [
  {
    "id": "y",
    "name": "Need accessible",
    "color": "#f2b21c",
    "text": "Top of pack. Rain jacket, warm layers, first-aid kit, water filter.",
    "points": "390,25 350,52.5 306,85 316,117.5 309,207.5 322.5,237.5 334,260 336,290 340,330 342.5,351.5 755,298 755,25",
    "spot": {
      "left": "74.17%",
      "top": "14.15%"
    },
    "gear": [
      [
        {
          "src": "/img/thermoball-trek-modular/rain-jacket-and-insulated-jacket.png",
          "alt": "Rain jacket and insulated jacket",
          "width": 277,
          "height": 263,
          "share": "31.3%"
        },
        {
          "src": "/img/thermoball-trek-modular/water-filter.png",
          "alt": "Water filter",
          "width": 169,
          "height": 163,
          "share": "21.9%"
        },
        {
          "src": "/img/thermoball-trek-modular/headlamp.png",
          "alt": "Headlamp",
          "width": 114,
          "height": 56,
          "share": "17.4%"
        },
        {
          "src": "/img/thermoball-trek-modular/first-aid-kit.png",
          "alt": "First-aid kit",
          "width": 91,
          "height": 129,
          "share": "12.5%"
        },
        {
          "src": "/img/thermoball-trek-modular/satellite-communicator.png",
          "alt": "Satellite communicator",
          "width": 58,
          "height": 104,
          "share": "8.3%"
        }
      ]
    ]
  },
  {
    "id": "o",
    "name": "Heavy",
    "color": "#ec7026",
    "text": "Core zone, away from the back. Stove, fuel, pot.",
    "points": "518.5,329 755,298 755,619.5 555.5,645.5",
    "spot": {
      "left": "82.38%",
      "top": "44.34%"
    },
    "gear": [
      [
        {
          "src": "/img/thermoball-trek-modular/stove-and-pot.png",
          "alt": "Stove and pot",
          "width": 154,
          "height": 228,
          "share": "21.6%"
        },
        {
          "src": "/img/thermoball-trek-modular/fuel-canister.png",
          "alt": "Fuel canister",
          "width": 129,
          "height": 122,
          "share": "18.7%"
        },
        {
          "src": "/img/thermoball-trek-modular/lighter.png",
          "alt": "Lighter",
          "width": 43,
          "height": 73,
          "share": "6.1%"
        },
        {
          "src": "/img/thermoball-trek-modular/bowls-and-utensils.png",
          "alt": "Bowls and utensils",
          "width": 250,
          "height": 156,
          "share": "37.5%"
        }
      ]
    ]
  },
  {
    "id": "r",
    "name": "Heaviest",
    "color": "#bc1e2d",
    "text": "Core zone, close to the spine for a comfortable center of gravity. Food, tent, hydration bladder.",
    "points": "342.5,351.5 350,425 357.5,485 366,550 376,625 385,667.5 555.5,645.5 518.5,329",
    "spot": {
      "left": "60.26%",
      "top": "40.57%"
    },
    "gear": [
      [
        {
          "src": "/img/thermoball-trek-modular/bear-canister-with-food.png",
          "alt": "Bear canister with food",
          "width": 178,
          "height": 262,
          "share": "21.7%"
        },
        {
          "src": "/img/thermoball-trek-modular/packed-tent.png",
          "alt": "Packed tent",
          "width": 241,
          "height": 170,
          "share": "36.5%"
        },
        {
          "src": "/img/thermoball-trek-modular/hydration-bladder.png",
          "alt": "Hydration bladder",
          "width": 132,
          "height": 311,
          "share": "14.6%"
        }
      ]
    ]
  },
  {
    "id": "g",
    "name": "Bulky, lightweight",
    "color": "#26774a",
    "text": "Bottom of pack, for lumbar support and shock absorption. Sleeping bag and light items not needed until camp.",
    "points": "385,667.5 393,705 404,750 411,790 409,900 404,930 417.5,950 445,964 535,970 625,942.5 725,895 755,860 755,619.5",
    "spot": {
      "left": "79.47%",
      "top": "71.89%"
    },
    "gear": [
      [
        {
          "src": "/img/thermoball-trek-modular/sleeping-bag-and-sleeping-pad.png",
          "alt": "Sleeping bag and sleeping pad",
          "width": 467,
          "height": 204,
          "share": "64.1%"
        },
        {
          "src": "/img/thermoball-trek-modular/stuff-sack.png",
          "alt": "Stuff sack",
          "width": 124,
          "height": 241,
          "share": "15.3%"
        },
        {
          "src": "/img/thermoball-trek-modular/insulated-beanie.png",
          "alt": "Insulated beanie",
          "width": 95,
          "height": 90,
          "share": "13.3%"
        }
      ],
      [
        {
          "src": "/img/thermoball-trek-modular/base-layer-top.png",
          "alt": "Base layer top",
          "width": 172,
          "height": 184,
          "share": "22.4%"
        },
        {
          "src": "/img/thermoball-trek-modular/base-layer-bottoms.png",
          "alt": "Base layer bottoms",
          "width": 135,
          "height": 187,
          "share": "17.3%"
        },
        {
          "src": "/img/thermoball-trek-modular/wool-socks.png",
          "alt": "Wool socks",
          "width": 175,
          "height": 123,
          "share": "26.8%"
        }
      ]
    ]
  },
  {
    "id": "b",
    "name": "Frequent use",
    "color": "#1f6fb8",
    "text": "Used throughout the day and easy to access: snacks, sunscreen, maps, camera, utility tool, lip balm, water bottles, toilet kit.",
    "points": "128,848 140,826 158,812 178,806 205,801 240,797 280,794 308,793 309,806 313,825 310,850 309,900 308,960 305,967 290,969 240,968 205,965 168,954 150,946 135,930 125,908 119,892 122,868",
    "spot": {
      "left": "28.48%",
      "top": "83.02%"
    },
    "gear": [
      [
        {
          "src": "/img/thermoball-trek-modular/water-bottle.png",
          "alt": "Water bottle",
          "width": 109,
          "height": 204,
          "share": "18.0%"
        },
        {
          "src": "/img/thermoball-trek-modular/energy-waffle.png",
          "alt": "Energy waffle",
          "width": 79,
          "height": 100,
          "share": "13.1%"
        },
        {
          "src": "/img/thermoball-trek-modular/sunscreen.png",
          "alt": "Sunscreen",
          "width": 50,
          "height": 125,
          "share": "8.5%"
        },
        {
          "src": "/img/thermoball-trek-modular/lip-balm.png",
          "alt": "Lip balm",
          "width": 33,
          "height": 104,
          "share": "4.9%"
        },
        {
          "src": "/img/thermoball-trek-modular/pocket-knife.png",
          "alt": "Pocket knife",
          "width": 39,
          "height": 192,
          "share": "5.1%"
        },
        {
          "src": "/img/thermoball-trek-modular/toilet-kit.png",
          "alt": "Toilet kit",
          "width": 181,
          "height": 153,
          "share": "24.3%"
        }
      ],
      [
        {
          "src": "/img/thermoball-trek-modular/energy-chews.png",
          "alt": "Energy chews",
          "width": 161,
          "height": 38,
          "share": "26.6%"
        },
        {
          "src": "/img/thermoball-trek-modular/sunglasses.png",
          "alt": "Sunglasses",
          "width": 174,
          "height": 82,
          "share": "24.3%"
        },
        {
          "src": "/img/thermoball-trek-modular/monocular.png",
          "alt": "Monocular",
          "width": 130,
          "height": 80,
          "share": "20.4%"
        },
        {
          "src": "/img/thermoball-trek-modular/gloves.png",
          "alt": "Gloves",
          "width": 136,
          "height": 150,
          "share": "18.7%"
        }
      ]
    ]
  },
  {
    "id": "c",
    "name": "Camp shoes",
    "color": "#111111",
    "text": "Clipped to the outside or packed at the bottom.",
    "gear": []
  }
];
