/* ===========================================================================
   DATASET - Large Magellanic Cloud / LMC Bar (Roman Space Telescope first light, 7 Dec 2026)
   One bundle per image. Positions fx,fy = fraction of image (0..1, top-left),
   placed by a validated WCS (STScI AVM + Gaia DR3). Landmark stories/designations
   carried verbatim from the processed image bundle (images/large-magellanic-cloud/landmarks.json).
   The engine (panels.html) reads everything below; adding another Roman image
   means dropping a sibling file like data/<id>.js - no engine changes.
   =========================================================================== */
window.DATASETS = window.DATASETS || {};
window.DATASETS['large-magellanic-cloud'] = {
  id: 'large-magellanic-cloud',
  // image served to OpenSeadragon: the bundled display JPEG (portable, works in an
  // artifact sandbox). For the website, point tileSources at the DZI pyramid instead
  // (tiles don't exist yet for this image; the dzi path is forward metadata, harmless).
  image: { tileSources: 'https://shreyasmandre2.github.io/first-light-tiles-b/large-magellanic-cloud/large-magellanic-cloud.dzi', dzi: 'https://shreyasmandre2.github.io/first-light-tiles-b/large-magellanic-cloud/large-magellanic-cloud.dzi' },
  grid: { cols: 6, rows: 4 },
  stopPx: 26,
  orientation: { note: 'north points right (tilted slightly up), east points up' },
  intro: {
    kicker: 'Roman Space Telescope · Large Magellanic Cloud',
    title: 'THE NEIGHBOUR GALAXY',
    lede: 'A whole companion galaxy fits inside this single frame - millions of stars strung along a glowing bar. Dive into a square and it opens into more squares - from the full galaxy down to a nebula shaped like a letter S.',
    headsUp: "Heads up, navigator: this image isn't oriented the usual way - <b>north points to the right, not up</b> (tilted slightly upward, with east pointing up). Real sky-readers always check which way is north before reading a chart."
  },
  credit: {
    html: 'Image: <a href="https://science.nasa.gov/asset/roman/large-magellanic-cloud/" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline">NASA, STScI, Caltech/IPAC</a> · Nancy Grace Roman Space Telescope · first light, 7 Dec 2026',
    source: 'https://science.nasa.gov/asset/roman/large-magellanic-cloud/'
  },
  landmarks: [
  {
    "name": "The Watchtower",
    "desig": "Gaia DR3 4657954193667549184",
    "role": "Beacon star · mag 7.7",
    "fx": 0.113,
    "fy": 0.112,
    "story": "The single brightest point in the whole view — and a clue in disguise. It is so bright because it sits much closer to us than the galaxy behind it. Find it first; it is your anchor for everything else.",
    "deep": "This blazing point is almost certainly a foreground star in our own Milky Way, drifting between us and the Large Magellanic Cloud far beyond. Astronomers separate the near stars from the galaxy's own by parallax — the tiny yearly wobble a nearby star shows as Earth circles the Sun, while the Cloud's stars, 160,000 light-years away, barely shift at all. So one picture layers two very different distances: a sprinkle of close Milky Way stars over millions of stars in another galaxy entirely. Its twelve spikes are not real — they are diffraction from the six struts holding Roman's mirror, each strut throwing two, the badge every bright star in the image wears.",
    "link": {
      "url": "https://en.wikipedia.org/wiki/Stellar_parallax",
      "label": "How parallax measures distance · Wikipedia"
    }
  },
  {
    "name": "The High Lantern",
    "desig": "Gaia DR3 4658064213539691648",
    "role": "Beacon star · mag 9.0",
    "fx": 0.411,
    "fy": 0.124,
    "story": "A bright marker near the top edge of the field. Use it to keep your bearings along the upper rim while you hunt for the fainter landmarks lower down.",
    "deep": "A star's colour is a thermometer: blue-white stars burn hottest, at tens of thousands of degrees, while red stars are the coolest. Astronomers read temperature straight from colour, then pair it with brightness to place a star on the Hertzsprung-Russell diagram, the master chart of how stars live and die. But be careful with the hues here — Roman's eight filters were blended for impact, not true colour, so the real thermometer lives in the star's measured light, not in the rendered picture.",
    "link": {
      "url": "https://en.wikipedia.org/wiki/Stellar_classification",
      "label": "Colour & temperature · Wikipedia"
    }
  },
  {
    "name": "The Low Beacon",
    "desig": "Gaia DR3 4652120734684943616",
    "role": "Beacon star · mag 8.9",
    "fx": 0.06,
    "fy": 0.967,
    "story": "A steady star down in the corner, away from the crowded bar. It sits right around the faintest a sharp eye could catch without a telescope — a handy lesson in how star brightness is counted.",
    "deep": "Astronomers measure brightness on the magnitude scale, which runs backwards: smaller numbers mean brighter stars. This beacon near 9th magnitude is just past the naked-eye limit (about 6th magnitude under a dark sky), so you would need binoculars to see it. The scale is steep — every 5 magnitudes is a hundred-fold change in brightness — which is how one image can hold both a dazzling beacon and millions of stars thousands of times fainter, each still carefully measured by the telescope.",
    "link": {
      "url": "https://en.wikipedia.org/wiki/Apparent_magnitude",
      "label": "The magnitude scale · Wikipedia"
    }
  },
  {
    "name": "The Galaxy Behind",
    "desig": "ESO 56-104",
    "role": "Background galaxy seen through the bar",
    "fx": 0.289,
    "fy": 0.631,
    "story": "Look closely: this little smudge is not a star at all, but a whole galaxy far beyond the Cloud. Its light is shining right through the gaps between the millions of nearer stars.",
    "deep": "ESO 56-104 is a background galaxy, one of several glimpsed straight through the Large Magellanic Cloud's dense star field. It lies far behind the Cloud — the Cloud is 160,000 light-years away, while a galaxy like this sits hundreds of millions of light-years beyond — so a single Roman frame stacks wildly different distances at once: foreground Milky Way stars, the Cloud's millions of stars, and remote galaxies showing through the gaps. Spotting them is useful science: distant galaxies make fixed reference points for gauging the tiny motions of the Cloud's own stars, and their light, stretched redder by the expanding universe, betrays how far away they truly are.",
    "link": {
      "url": "https://science.nasa.gov/asset/roman/large-magellanic-cloud/",
      "label": "Roman's LMC image · NASA, STScI"
    }
  },
  {
    "name": "The Hidden Ember",
    "desig": "LHA 120-N 127A",
    "role": "Faint glowing nebula (H II region)",
    "fx": 0.391,
    "fy": 0.496,
    "story": "A faint patch of glowing gas just left of the middle — easy to miss against the blaze of stars, but a real stellar nursery where new stars are quietly switching on.",
    "deep": "LHA 120-N 127A is a fainter H II region tucked into the star-crowded bar. Like every H II region it glows because newborn massive stars flood the surrounding hydrogen with ultraviolet light, knocking electrons loose; when the electrons recombine, the gas gives off its telltale red glow. Finding the faint ones is a navigator's skill — a soft nebula hides easily among millions of stars, which is why astronomers use narrow colour filters tuned to hydrogen's light to make regions like this leap out. Each one marks a fresh pocket of star birth strung along the Cloud's bar.",
    "link": {
      "url": "https://en.wikipedia.org/wiki/H_II_region",
      "label": "H II regions & star birth · Wikipedia"
    }
  },
  {
    "name": "The Ancient Swarm",
    "desig": "NGC 1916",
    "role": "Dense old star cluster",
    "fx": 0.582,
    "fy": 0.737,
    "story": "A tight, round swarm of stars right beside the glowing S — so tightly packed it looks like one fuzzy ball. Unlike the young clusters nearby, this one is old, its stars crowded close after a very long life together.",
    "deep": "NGC 1916 is one of the dense, old 'populous clusters' that stud the Large Magellanic Cloud — a tightly bound ball of many thousands of stars, globular-like in appearance. Clusters are a gift to astronomers: every star in one was born together from a single cloud, sharing an age and chemistry, so plotting the members' brightness against their colour dates the whole family at once. The Cloud's clusters are especially prized because its stars carry fewer heavy elements than the Milky Way's, letting us test how stars age in conditions closer to the early universe. At 160,000 light-years Roman splits such a cluster into individual stars — impossible for clusters in far more distant galaxies.",
    "link": {
      "url": "https://science.nasa.gov/asset/roman/large-magellanic-cloud/",
      "label": "Roman's LMC image · NASA, STScI"
    }
  },
  {
    "name": "The Glowing S",
    "desig": "LHA 120-N 119 · NGC 1910",
    "role": "Giant star-forming nebula (H II region)",
    "fx": 0.688,
    "fy": 0.701,
    "isTarget": true,
    "story": "The showpiece of this whole view — a huge cloud of glowing gas bent into the shape of a letter S, freckled with bubbles where brand-new stars are being born. This is the landmark we want you to find.",
    "deep": "LHA 120-N 119 is a vast H II region: hydrogen gas set aglow and hollowed into bubbles by the fierce radiation of hot young stars born inside it, among them the cluster NGC 1910. Its unusual S- or spiral-shape, rare for a nebula, traces how stellar winds and past explosions have stirred the gas. It sits in the main bar of the Large Magellanic Cloud — a small companion galaxy just 160,000 light-years away, so near that Roman can capture its whole crowded heart, 10 to 15 million stars, in one frame. The Cloud's gas holds fewer heavy elements than our Milky Way's, more like the young galaxies of the early universe, making glowing regions like this a nearby window onto how stars formed long ago.",
    "link": {
      "url": "https://en.wikipedia.org/wiki/N119",
      "label": "The N119 nebula · Wikipedia"
    }
  },
  {
    "name": "The Blinking Giant",
    "desig": "S Doradus · HD 35343",
    "role": "Luminous blue variable · the Cloud's showpiece star",
    "fx": 0.682,
    "fy": 0.75,
    "story": "One of the most dazzling stars in the whole galaxy — a blue supergiant about a million times brighter than the Sun that slowly swells and fades over years. Stars that 'blink' like this are named after it.",
    "deep": "S Doradus is a luminous blue variable, the very prototype of its class: a colossal, unstable star shining around a million times brighter than the Sun, drifting between about 9th and 11th magnitude as it heaves off its outer layers. It is just one of the restless stars Roman caught across this bar — more than 100,000 of the Cloud's stars are variables. Two kinds matter most for measuring the universe: Cepheids, whose pulsation period reveals their true brightness (Henrietta Leavitt's discovery, from Magellanic Cloud stars, that a brighter Cepheid pulses more slowly), and RR Lyrae stars, which cycle in roughly a day. Because every star here lies at the same known distance, the Large Magellanic Cloud is where astronomers calibrate these 'standard candles' — the first rungs of the cosmic distance ladder that measures the whole universe.",
    "link": {
      "url": "https://science.nasa.gov/missions/roman-space-telescope/nasas-roman-captures-oddball-stars-blinking-in-large-magellanic-cloud/",
      "label": "Blinking stars & the distance ladder · NASA"
    }
  },
  {
    "name": "The Right Sentinel",
    "desig": "Gaia DR3 4658126920078292224",
    "role": "Beacon star · mag 9.5",
    "fx": 0.909,
    "fy": 0.271,
    "story": "A beacon over on the right side of the field. Pairing it with a brighter star nearby is the classic way to 'star-hop' your way across a crowded view like this one.",
    "deep": "Gaia, the mission that catalogued this star, measures far more than brightness — it tracks each star's slow drift across the sky, its proper motion, a fraction of an arc-second a year. Those motions are tiny but real, so a precise star map must be propagated forward to the exact date a picture was taken; that very step pinned every star in this image to where Roman caught it in November 2026. The Cloud's stars also share a bulk drift as the whole galaxy sweeps along its orbit around the Milky Way — a motion astronomers untangle star by star.",
    "link": {
      "url": "https://en.wikipedia.org/wiki/Proper_motion",
      "label": "How stars drift · Wikipedia"
    }
  },
  {
    "name": "The Rim Light",
    "desig": "Gaia DR3 4658325381889742336",
    "role": "Edge beacon · mag 9.3",
    "fx": 0.995,
    "fy": 0.612,
    "story": "A marker star right at the picture's edge — reach it and you have panned as far as this image goes. Edge landmarks tell a navigator exactly where the map runs out.",
    "deep": "Each pixel in Roman's camera spans about 0.11 arc-seconds, yet the full mosaic is more than 52,000 pixels across — wide enough to hold a whole galaxy's central bar, 10 to 15 million stars, in a single frame. That rare blend of fine detail and enormous field is Roman's signature: it sees as sharply as Hubble but across an area roughly a hundred times larger, which is why an entire satellite galaxy can fit inside one picture. The image took about 28 hours through eight filters and filled well over a terabyte of data.",
    "link": {
      "url": "https://en.wikipedia.org/wiki/Nancy_Grace_Roman_Space_Telescope",
      "label": "Roman's giant field of view · Wikipedia"
    }
  }
]
};
