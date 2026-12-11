/* ===========================================================================
   DATASET — Carina Nebula Complex (Roman Space Telescope first light, 7 Dec 2026)
   One bundle per image. Positions fx,fy = fraction of image (0..1, top-left),
   placed by a validated WCS (STScI AVM + Gaia DR3, RMS 0.15-0.23"). Star IDs and
   spectral types cross-matched via NASA HEASARC (Hipparcos / Bright Star Cat /
   Tycho-2). The engine (panels.html) reads everything below; adding another Roman
   image means dropping a sibling file like data/<id>.js — no engine changes.
   =========================================================================== */
window.DATASETS = window.DATASETS || {};
window.DATASETS.carina = {
  id: 'carina',
  // image served to OpenSeadragon. Default: the bundled 6000-px JPEG (portable, works
  // in an artifact sandbox). For the website, point tileSources at the DZI pyramid
  // (full 45680x28406 native res) — e.g. open with ?tiles=dzi, or set tileSources:dzi.
  image: { tileSources: 'tiles/carina/carina.dzi', dzi: 'tiles/carina/carina.dzi' },
  grid: { cols: 6, rows: 4 },
  stopPx: 26,
  orientation: { note: 'north points right, east points up' },
  intro: {
    kicker: 'Roman Space Telescope · Carina Nebula',
    title: 'THE SKY GRID',
    lede: 'The sky is split into squares. Dive into a square and it opens into more squares — deeper and deeper, from a whole nebula down to a single star. Every square that holds something special tells you its story.',
    headsUp: "Heads up, navigator: this image isn't oriented the usual way — <b>north points to the right, not up</b> (and east points up). Real sky-readers always check which way is north before reading a chart."
  },
  credit: {
    html: 'Image: <a href="https://science.nasa.gov/asset/roman/carina-nebula-complex/" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline">NASA, STScI, Caltech/IPAC</a> · Nancy Grace Roman Space Telescope · first light, 7 Dec 2026',
    source: 'https://science.nasa.gov/asset/roman/carina-nebula-complex/'
  },
  // which navigation lessons (content/lessons.json) surface, and when, during Discovery.
  lessonCues: [
    { key: 'field_orientation', at: 'start' },
    { key: 'star_hopping',      onEvent: 'wrongTurn' },
    { key: 'magnitude_scale',   onLandmark: 'The Lighthouse' },
    { key: 'colour_temperature',onLandmark: 'The Diamond' },
    { key: 'parallax',          onLandmark: 'The High Spark' },
    { key: 'nebula_types',      onLandmark: 'The Bubble' },
    { key: 'proper_motion',     onLandmark: 'The Low Lantern' },
    { key: 'angular_scale',     atDepth: 1 }
  ],
  landmarks: [
    { name: 'The Lighthouse', desig: 'HD 92397 · HR 4177', role: 'Orange giant · brightest star here', fx: 0.064, fy: 0.548,
      story: "The brightest star in the whole view — your lighthouse. Find it first; every other landmark is easier to place once you know where this one sits.",
      deep: "The brightest star in the frame — HR 4177, catalogued as HD 92397 — is a cool orange giant, a star that has swollen and reddened near the end of its life. It glows around fourth to fifth magnitude, just bright enough to catch with the unaided eye from a dark sky. Its twelve spikes aren't real: they're diffraction from the six struts that hold the telescope's secondary mirror — each strut throws two spikes — so every bright star in a Roman image wears the same twelve-pointed badge (Hubble, with four struts, shows just four). Navigators work the same way — pick the single most distinctive beacon, then describe everything else by where it lies relative to that anchor.",
      link: { url: 'https://en.wikipedia.org/wiki/Diffraction_spike', label: 'Why bright stars have spikes · Wikipedia' } },
    { name: 'The Diamond', desig: 'HD 92436 · HR 4179', role: 'Red giant · near the naked-eye limit', fx: 0.318, fy: 0.437,
      story: "A brilliant star high in the field — but looks can deceive. It shines white here, yet it is really a cool red giant; the colour you see is the picture's doing, not the star's.",
      deep: "HR 4179 (HD 92436) is a red giant — a cool, bloated M-type star near the end of its life — yet in this view it blazes crisp white. That is a navigator's warning: this image was processed for impact, not for true colour, so treat every hue here as a guide rather than a measurement. The star sits near sixth magnitude, about the faintest a person can see without a telescope from a truly dark sky. Its real temperature is written in its light, not in the processed picture.",
      link: { url: 'https://en.wikipedia.org/wiki/Color_index', label: 'Colour as a thermometer · Wikipedia' } },
    { name: 'The Cosmic Cliffs', desig: 'NGC 3324 · Collinder 225', role: 'Young star cluster & ridge', fx: 0.479, fy: 0.646,
      story: "A ridge of glowing gas and dust carved into cliffs and peaks by the young star cluster beside it. This is the spot the James Webb telescope made famous in 2022.",
      deep: "NGC 3324 is a young cluster whose fierce starlight is eating into the wall of the surrounding gas cloud, sculpting the ridge Webb nicknamed the 'Cosmic Cliffs' in July 2022. The tallest peaks stand about 7 light-years high, and the region lies roughly 7,600 light-years away. The glowing edge is an ionisation front, where ultraviolet light boils gas off the cloud and new stars condense in the compressed material just behind it.",
      link: { url: 'https://science.nasa.gov/missions/webb/nasas-webb-reveals-cosmic-cliffs-glittering-landscape-of-star-birth/', label: 'The Cosmic Cliffs · NASA Webb' } },
    { name: 'The Bubble', desig: 'Gum 31 · IC 2599', role: 'Glowing nebula (H II region)', fx: 0.557, fy: 0.639,
      story: "A giant bubble of glowing gas blown open around the young cluster at the centre of this view — NASA points to it as the heart of the Roman image.",
      deep: "Gum 31 is an H II region: a bubble of hydrogen set aglow and hollowed out by the radiation and winds of the young NGC 3324 cluster inside it. It spans about 12 arc-minutes on the sky — roughly 8 parsecs across — and is just one pocket of the vast Carina star-forming complex. The reddish glow is hydrogen recombining after being ionised; the dark fingers are denser dust not yet blown away, where more stars are still forming.",
      link: { url: 'https://science.nasa.gov/missions/roman-space-telescope/nasas-roman-sees-stellar-melting-pot-in-carina-nebula-complex/', label: "Roman's Carina image · NASA" } },
    { name: 'The Low Lantern', desig: 'HD 92072', role: 'Blue B-type star · mag 7', fx: 0.094, fy: 0.870,
      story: "A steady star low on the left — too faint for the naked eye, but an easy marker in the telescope's view, and handy for keeping your bearings down this side of the field.",
      deep: "HD 92072 is a hot, blue main-sequence B-star — far younger and bluer than the giants elsewhere in the frame. The Gaia mission that catalogued it measures far more than brightness: it tracks each star's tiny drift across the sky from year to year, its 'proper motion.' Those motions are small, a fraction of an arc-second a year, but real, which is why a precise star map must be propagated to the exact date a picture was taken — the same step that pinned down where every star in this image falls.",
      link: { url: 'https://en.wikipedia.org/wiki/Proper_motion', label: 'How stars drift · Wikipedia' } },
    { name: 'The High Spark', desig: 'TYC 8613-2034-1', role: 'Beacon star · mag 8', fx: 0.703, fy: 0.447,
      story: "A fainter beacon high on the right. Pairing a faint star like this with a bright one nearby is a classic way to 'star-hop' across a field.",
      deep: "How do we know some stars sit in front of the nebula and others within it? Distance. Gaia measures a star's distance by parallax — the tiny shift in its apparent position as Earth swings around the Sun each year; nearer stars shift more. The nebula behind these stars lies thousands of light-years off, so a bright foreground star and a faint distant one can appear side by side yet be nowhere near each other in space.",
      link: { url: 'https://en.wikipedia.org/wiki/Stellar_parallax', label: 'Measuring star distances · Wikipedia' } },
    { name: 'The Edge Watcher', desig: 'TYC 8609-888-1', role: 'Edge beacon · mag 9', fx: 0.978, fy: 0.644,
      story: "A marker star right at the field's edge. Edge landmarks tell you when you've panned as far as the picture goes.",
      deep: "A star's colour is a thermometer: blue-white stars are the hottest, at tens of thousands of degrees; yellow stars like the Sun are middling; red stars are the coolest. Astronomers read temperature straight from colour, and colour-plus-brightness places a star on the Hertzsprung-Russell diagram, the most useful chart in stellar astronomy. (This image was processed for beauty, so treat its colours as a guide, not a measurement.)",
      link: { url: 'https://en.wikipedia.org/wiki/Stellar_classification', label: 'Colour & temperature · Wikipedia' } },
    { name: 'The Little Jewel Box', desig: 'NGC 3293 · Collinder 224', role: 'Young open star cluster', fx: 0.783, fy: 0.784, isTarget: true,
      story: "A glittering knot of young stars at the lower right — NASA's own nickname for it is the Little Jewel Box. They were all born together about 10 million years ago.",
      deep: "An open cluster like NGC 3293 is a family of stars born from one cloud, sharing an age and composition — which is what makes it so useful. Plot the members' brightness against their colour on a Hertzsprung-Russell diagram and the point where stars turn off the main sequence dates the cluster at roughly 10 million years. Most members still blaze blue-white, but at least one has already swollen into a red giant, because the most massive stars age fastest. Lacaille catalogued it in 1751; it lies about 8,000 light-years away.",
      link: { url: 'https://en.wikipedia.org/wiki/NGC_3293', label: 'NGC 3293 · Wikipedia' } }
  ]
};
