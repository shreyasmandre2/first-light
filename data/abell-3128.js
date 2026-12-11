/* ===========================================================================
   DATASET - Abell 3128 Galaxy Cluster (Roman Space Telescope first light, 7 Dec 2026)
   One bundle per image. Positions fx,fy = fraction of image (0..1, top-left),
   placed by a validated WCS (STScI AVM + Gaia DR3). Landmark stories/designations
   carried verbatim from the processed image bundle (images/abell-3128/landmarks.json).
   The engine (panels.html) reads everything below; adding another Roman image
   means dropping a sibling file like data/<id>.js - no engine changes.
   =========================================================================== */
window.DATASETS = window.DATASETS || {};
window.DATASETS['abell-3128'] = {
  id: 'abell-3128',
  // image served to OpenSeadragon: the bundled display JPEG (portable, works in an
  // artifact sandbox). For the website, point tileSources at the DZI pyramid instead
  // (tiles don't exist yet for this image; the dzi path is forward metadata, harmless).
  image: { tileSources: 'https://shreyasmandre2.github.io/first-light-tiles-a/abell-3128/abell-3128.dzi', dzi: 'https://shreyasmandre2.github.io/first-light-tiles-a/abell-3128/abell-3128.dzi' },
  grid: { cols: 6, rows: 4 },
  stopPx: 26,
  orientation: { note: 'north points left (tilted ~15 deg up), east points down - strongly rotated field' },
  intro: {
    kicker: 'Roman Space Telescope · Abell 3128 Galaxy Cluster',
    title: 'COSMIC CONFETTI',
    lede: 'Hundreds of galaxies are sprinkled across this field like confetti frozen in deep space. Dive into a square and it opens into more squares - down from the whole cluster to a single thread of starlight bent by gravity.',
    headsUp: "Heads up, navigator: this image isn't oriented the usual way - <b>north points to the left, not up</b> (tilted a little upward, with east pointing down). Real sky-readers always check which way is north before reading a chart."
  },
  credit: {
    html: 'Image: <a href="https://science.nasa.gov/missions/roman-space-telescope/nasas-roman-reveals-cosmic-confetti-sprinkled-in-distant-galaxy-cluster/" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline">NASA, STScI, Caltech/IPAC</a> · Nancy Grace Roman Space Telescope · first light, 7 Dec 2026',
    source: 'https://science.nasa.gov/missions/roman-space-telescope/nasas-roman-reveals-cosmic-confetti-sprinkled-in-distant-galaxy-cluster/'
  },
  landmarks: [
  {"name":"The Cosmic Magnifying Glass", "desig":"DES J0330-5228 · SPT-CL J0330-5228", "role":"Gravitational lens · background cluster", "fx":0.362, "fy":0.533, "isTarget":true,
   "story":"Look for a thin, curved streak of blue light near the middle-left of the view: a mirage made by gravity. A whole cluster of galaxies sitting far behind Abell 3128 is so heavy that it bends the light of an even more distant galaxy into a glowing arc, like a cosmic magnifying glass. This is the showpiece of the whole picture, so find the arc and you are seeing starlight that has been bent on its way to you.",
   "deep":"This is the strong gravitational lens DES J0330-5228, also catalogued as the galaxy cluster SPT-CL J0330-5228 lying roughly four to five billion light-years away, directly behind the much nearer Abell 3128. Its mass, about nine trillion Suns packed inside an 'Einstein radius' of some six arc-seconds, warps spacetime so sharply that light from a background galaxy at redshift 1.45 is smeared into the blue arc, and that light set out more than nine billion years ago. Einstein predicted this bending of light in 1915, and astronomers now use natural lenses like this both to weigh a cluster's invisible dark matter and to magnify galaxies far too faint to see any other way.",
   "link":{"url":"https://arxiv.org/abs/1512.03062","label":"DES J0330-5228 strong lens · arXiv"}},

  {"name":"The Golden Heart", "desig":"2MASX J03303770-5232576", "role":"Giant elliptical · Abell 3128 core", "fx":0.455, "fy":0.490,
   "story":"Near the middle of the view sits a fat, golden ball of light with no spiral arms: a giant elliptical galaxy at the very heart of the Abell 3128 cluster. It is one of a few hundred galaxies held together in a single swarm by gravity, about 800 million light-years away in the constellation Horologium.",
   "deep":"A galaxy cluster is the largest thing gravity has had time to bind together, and here a few hundred galaxies swarm through a shared pool of million-degree gas. Yet the galaxies and gas are only a sliver of the mass: most of a cluster is invisible dark matter, first inferred by Fritz Zwicky in 1933 when he found the galaxies in the Coma cluster were moving far too fast to stay bound by their visible matter alone. This galaxy glows gold rather than blue because it is packed with old, cool stars and ran out of the cold gas needed to build new ones long ago.",
   "link":{"url":"https://science.nasa.gov/missions/roman-space-telescope/nasas-roman-reveals-cosmic-confetti-sprinkled-in-distant-galaxy-cluster/","label":"Abell 3128 · NASA Roman"}},

  {"name":"The Charted Galaxy", "desig":"IC 1945", "role":"Cluster member · mapped over a century ago", "fx":0.591, "fy":0.208,
   "story":"High in the frame floats IC 1945, one of the very few galaxies here with a name from an old-fashioned catalogue written down more than a hundred years ago. Its light is stretched by just the right amount to show that it truly belongs to the Abell 3128 cluster, a real member of the swarm.",
   "deep":"IC 1945 comes from the Index Catalogue, the two supplements John Dreyer added to his New General Catalogue in 1895 and 1908, long before anyone knew galaxies were separate 'island universes' far beyond the Milky Way. Its measured redshift, about z = 0.062, matches the cluster almost exactly, and that is how astronomers confirm membership: a galaxy sharing the cluster's redshift is riding along with it through the expanding universe rather than merely lining up by chance. Most of the fainter smudges around it had to wait for modern digital sky surveys to be catalogued at all.",
   "link":{"url":"https://en.wikipedia.org/wiki/New_General_Catalogue","label":"The Index Catalogue (IC) · Wikipedia"}},

  {"name":"The Far-Side Islander", "desig":"2MASX J03320756-5215399", "role":"Cluster member · far from the core", "fx":0.096, "fy":0.726,
   "story":"Way over on the left edge, far from the crowded centre, sits another member of the Abell 3128 cluster. It shows how huge the cluster really is: its galaxies are scattered right across this enormous picture, not just bunched together in the middle.",
   "deep":"This galaxy was picked out as a bright, extended source by 2MASS, the Two Micron All-Sky Survey, which mapped the entire sky in infrared light, the band where massive old galaxies shine strongly and dust turns nearly transparent. Its redshift of about z = 0.061 places it firmly inside Abell 3128, yet it lies far from the core, because clusters are not tidy balls but sprawling, lumpy structures tens of millions of light-years across. Galaxies this far out drift slowly inward over billions of years, one of the ways a cluster keeps growing.",
   "link":{"url":"https://en.wikipedia.org/wiki/2MASS","label":"The 2MASS infrared survey · Wikipedia"}},

  {"name":"The Deep Traveler", "desig":"2MASX J03301904-5254135", "role":"Background galaxy · z ≈ 0.11", "fx":0.834, "fy":0.559,
   "story":"This galaxy looks like it sits among the cluster, but that is a trick of the flat picture: it is actually almost twice as far away, around 1.4 billion light-years off. Its light left home while Earth's oceans still held only simple, single-celled life.",
   "deep":"Redshift turns colour into distance: as the universe expands it stretches passing light to longer, redder wavelengths, and the more a galaxy's light is stretched, the farther away and longer ago it lies. At about z = 0.11 this galaxy's light has been travelling for well over a billion years, so we see it as it was, not as it is now, a built-in time machine. On the sky it appears to neighbour the cluster galaxies, yet in depth it sits far behind them, because a single flat image hides which objects are near and which are far.",
   "link":{"url":"https://en.wikipedia.org/wiki/Redshift","label":"Redshift & distance · Wikipedia"}},

  {"name":"The Rainbow Maker", "desig":"WISEA J032947.92-522523.9", "role":"Distant quasar · z ≈ 1.2", "fx":0.359, "fy":0.247,
   "story":"This tiny point of light is a quasar: the dazzling core of a galaxy where a giant black hole is feeding. Abell 3128 is the only one of Roman's first pictures taken through a special grid called a grism, which fans every object's light into a little rainbow, and from a quasar's rainbow scientists can read what it is made of and how far away it lies.",
   "deep":"A grism, a prism married to a diffraction grating, spreads each object's light into a spectrum, and the bright and dark lines in that spectrum act like a barcode of the atoms present and a ruler for distance. This quasar sits at about redshift z = 1.2, meaning its light set out roughly eight billion years ago from gas spiralling into a supermassive black hole millions to billions of times the mass of the Sun. NASA highlighted one such active galactic nucleus in this very field precisely because its grism spectrum, not its star-like dot, was what revealed it to be a far-off black-hole engine rather than a nearby star.",
   "link":{"url":"https://en.wikipedia.org/wiki/Grism","label":"What a grism does · Wikipedia"}},

  {"name":"The Lighthouse", "desig":"Gaia DR3 4735789824296104320", "role":"Brightest star · mag 7.6", "fx":0.321, "fy":0.789,
   "story":"The brightest star in the whole view: your lighthouse. It is a star in our own Milky Way, sitting in front of everything else, and like every bright star here it wears twelve spikes of light. Find it first, and every other landmark is easier to place.",
   "deep":"At magnitude 7.6 this foreground star is the brightest point in the frame, though still just too faint to catch with the unaided eye. Its twelve spikes are not real rays but diffraction, light bending around the six struts that hold Roman's secondary mirror — each strut throws two spikes — so every bright star in the image carries the same twelve-pointed badge. The galaxies behind it lie millions to billions of light-years away, while this star is only thousands of light-years off inside our own Galaxy, which is why depth, not brightness, truly separates them.",
   "link":{"url":"https://en.wikipedia.org/wiki/Diffraction_spike","label":"Why bright stars have spikes · Wikipedia"}},

  {"name":"The Corner Lantern", "desig":"Gaia DR3 4736010997932337536", "role":"Beacon star · mag 9.8", "fx":0.032, "fy":0.032,
   "story":"A steady star tucked into the very top-left corner. Corner markers like this one tell you exactly where the edge of the picture is, so you never lose your bearings while exploring.",
   "deep":"Gaia, the European mission that catalogued this star, fixes its distance by parallax: the tiny yearly wobble in its apparent position as Earth swings from one side of its orbit to the other. Nearer stars wobble more, and the shift is measured in mere fractions of an arc-second, yet that is enough to triangulate distances right across the Milky Way. That same precise catalogue is what let astronomers lock this image's star positions onto the real sky.",
   "link":{"url":"https://en.wikipedia.org/wiki/Stellar_parallax","label":"Measuring star distances · Wikipedia"}},

  {"name":"The High Beacon", "desig":"Gaia DR3 4735674031978104832", "role":"Beacon star · mag 10.5", "fx":0.915, "fy":0.217,
   "story":"A marker star high on the right-hand side. Pair a fainter star like this one with a bright one nearby and you can 'star-hop' across the field, stepping from landmark to landmark.",
   "deep":"Besides brightness and distance, Gaia tracks each star's proper motion, its slow drift across the sky year after year as it orbits the Galaxy. These motions are small, a fraction of an arc-second a year, but real, which is why an accurate star map must be carried forward to the exact date a picture was taken. Over tens of thousands of years the familiar constellations will slowly rearrange themselves because of it.",
   "link":{"url":"https://en.wikipedia.org/wiki/Proper_motion","label":"How stars drift · Wikipedia"}},

  {"name":"The Side Marker", "desig":"Gaia DR3 4735760618518639744", "role":"Beacon star · mag 9.9", "fx":0.704, "fy":0.639,
   "story":"A bright beacon over on the right, filling in a stretch of sky with few other landmarks. Use it to keep your bearings whenever you pan toward the right-hand edge of the view.",
   "deep":"A star's brightness here is measured on the magnitude scale, a backwards ladder inherited from the ancient Greeks: smaller numbers mean brighter stars, and every five steps is a hundredfold change in light. This beacon at magnitude 9.9 is about eight times fainter than the Lighthouse star, yet both are foreground members of our own Galaxy, far closer than any of the galaxies scattered behind them. Reading brightness, colour and position together is the first real skill of sky navigation.",
   "link":{"url":"https://en.wikipedia.org/wiki/Apparent_magnitude","label":"The magnitude scale · Wikipedia"}}
]
};
