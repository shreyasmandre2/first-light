/* ===========================================================================
   DATASET - Fornax A / NGC 1316 - the Ghostly Galaxy (Roman Space Telescope first light, 7 Dec 2026)
   One bundle per image. Positions fx,fy = fraction of image (0..1, top-left),
   placed by a validated WCS (STScI AVM + Gaia DR3). Landmark stories/designations
   carried verbatim from the processed image bundle (images/fornax-a/landmarks.json).
   The engine (panels.html) reads everything below; adding another Roman image
   means dropping a sibling file like data/<id>.js - no engine changes.
   =========================================================================== */
window.DATASETS = window.DATASETS || {};
window.DATASETS['fornax-a'] = {
  id: 'fornax-a',
  // image served to OpenSeadragon: the bundled display JPEG (portable, works in an
  // artifact sandbox). For the website, point tileSources at the DZI pyramid instead
  // (tiles don't exist yet for this image; the dzi path is forward metadata, harmless).
  image: { tileSources: 'https://shreyasmandre2.github.io/first-light-tiles-a/fornax-a/fornax-a.dzi', dzi: 'https://shreyasmandre2.github.io/first-light-tiles-a/fornax-a/fornax-a.dzi' },
  grid: { cols: 6, rows: 4 },
  stopPx: 26,
  orientation: { note: 'north points up and to the left (~57 deg from vertical), east points to the lower-left' },
  intro: {
    kicker: 'Roman Space Telescope · Fornax A (NGC 1316)',
    title: 'THE GHOSTLY GALAXY',
    lede: 'A giant galaxy glows inside a ghostly haze of starlight it tore from smaller neighbours it swallowed long ago. Dive into a square and it opens into more squares - from the whole galaxy down to a single foreground star.',
    headsUp: "Heads up, navigator: this field is rotated - <b>north points up and to the left, not straight up</b> (about 57 deg over), with east toward the lower-left. Real sky-readers always check which way is north before reading a chart."
  },
  credit: {
    html: 'Image: <a href="https://science.nasa.gov/missions/roman-space-telescope/in-single-new-image-nasas-roman-captures-galaxy-in-flux/" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline">NASA, STScI, Caltech/IPAC</a> · Nancy Grace Roman Space Telescope · first light, 7 Dec 2026',
    source: 'https://science.nasa.gov/missions/roman-space-telescope/in-single-new-image-nasas-roman-captures-galaxy-in-flux/'
  },
  landmarks: [
  {
    "name": "The Lighthouse",
    "desig": "Gaia DR3 4854635417667721856",
    "role": "Brightest star · mag 7.1",
    "fx": 0.889,
    "fy": 0.205,
    "story": "The brightest star in the whole picture, high on the right — a nearby star in our own Milky Way, floating far in front of the galaxies. Find it first; it's your lighthouse, and every other landmark is easier to place once you know where this one shines. Notice the sharp spikes of light fanning out from it.",
    "deep": "This star glows at about magnitude 7.1 — just a touch too faint for the unaided eye, because this is a 'high-latitude' patch of sky aimed out of the Milky Way's crowded plane, so even the brightest foreground star here is modest. Those spikes shooting from it aren't real rays: they're diffraction, light bending around the thin struts that hold Roman's secondary mirror in place, which split each bright star into a crown of twelve spikes. Every bright star in a Roman image wears the same twelve-pointed badge, so the spikes are a quick way to tell a nearby star from a distant galaxy, which shows none at all.",
    "link": { "url": "https://en.wikipedia.org/wiki/Diffraction_spike", "label": "Why bright stars have spikes · Wikipedia" }
  },
  {
    "name": "The Second Beacon",
    "desig": "Gaia DR3 4854543127410402048",
    "role": "Bright beacon · mag 7.3",
    "fx": 0.283,
    "fy": 0.778,
    "story": "A brilliant star down in the lower left, almost as bright as the Lighthouse. Pair it with the Lighthouse and you have two anchors — draw a line between them in your mind and the galaxies sit off to one side. This is exactly how sky navigators 'star-hop' across a field.",
    "deep": "At magnitude 7.3 this is the second-brightest beacon in the frame. The magnitude scale is a quirk of history handed down from ancient Greece: it runs backwards, so smaller numbers mean brighter stars, and every 5 steps is a factor of exactly 100 in brightness. So the Lighthouse at mag 7.1 is only about a fifth of a magnitude brighter than this one — the two are near-twins to the eye. Reading brightness, and pairing bright stars into patterns, is the first skill of finding your way around any star field.",
    "link": { "url": "https://en.wikipedia.org/wiki/Apparent_magnitude", "label": "The magnitude scale · Wikipedia" }
  },
  {
    "name": "The Ghostly Galaxy",
    "desig": "NGC 1316 · Arp 154 · Fornax A",
    "role": "Giant merger-remnant galaxy",
    "fx": 0.468,
    "fy": 0.457,
    "story": "This is the goal — a giant, glowing galaxy wrapped in a ghostly haze of leftover starlight. It grew enormous by swallowing smaller galaxies, and the faint shells and loops around it are the shredded remains of its meals. Fly here to meet Fornax A, about 65 million light-years away.",
    "deep": "NGC 1316 is a lenticular (S0) galaxy — it has the smooth, featureless disk of a galaxy that long ago stopped making many stars, not the bright spiral arms of a young, gas-rich one. Its gentle outer glow is littered with ripples, arcs and loops: fossils of a dramatic past. Astronomers read it as a merger remnant, built over billions of years as it tore apart and absorbed smaller companions; spectra of its brightest globular clusters — ancient star-balls that survive a merger like beads in a shaken jar — date the main event to roughly 3 billion years ago. It is the brightest galaxy of the Fornax Cluster and a famous cosmic yardstick: it has hosted at least four Type Ia supernovae (exploding white dwarfs that all peak at nearly the same true brightness), and comparing that known brightness with how faint they appear helped pin down its distance of about 65 million light-years.",
    "link": { "url": "https://science.nasa.gov/missions/roman-space-telescope/in-single-new-image-nasas-roman-captures-galaxy-in-flux/", "label": "Roman's Fornax A image · NASA" },
    "isTarget": true
  },
  {
    "name": "The Fossil Shells",
    "desig": "NGC 1316 outer halo · tidal shells",
    "role": "Merger debris & radio-galaxy core",
    "fx": 0.518,
    "fy": 0.520,
    "story": "Zoom into the faint fog just outside the big galaxy's bright core and you're looking at starlight from other galaxies it ate long ago. The light settles into curved shells, like ripples frozen after a stone drops into a pond. Deep inside, gas is sliding down toward a hungry black hole.",
    "deep": "The shells and streams in Fornax A's halo are a merger's fingerprints. When two galaxies collide, their stars almost never hit — they're far too spread out — but gravity flings them onto long, looping orbits that pile up into faint concentric shells, a record you can read like tree rings. That same merger has funnelled gas down to the galaxy's centre, where an active supermassive black hole of around 130 to 150 million Suns feeds on it. The infalling gas powers two opposing jets of near-light-speed particles that inflate a pair of giant radio lobes — invisible to the eye but blazing in radio waves — which together stretch more than a million light-years, far beyond the starlight. That radio brilliance is why NGC 1316 earned the name Fornax A.",
    "link": { "url": "https://science.nasa.gov/image-article/apod-2005-june-28-the-giant-radio-lobes-of-fornax-a/", "label": "The giant radio lobes of Fornax A · NASA APOD" }
  },
  {
    "name": "The Little Pinwheel",
    "desig": "NGC 1317 (also NGC 1318)",
    "role": "Barred spiral companion",
    "fx": 0.368,
    "fy": 0.375,
    "story": "Just north of the giant — up and to the left — sits its small neighbour: a tidy spiral galaxy with a glowing bar across its middle and a ring where new stars are being born. Next to the ghostly galaxy it looks almost untouched, a reminder of what galaxies look like before a big merger scrambles them.",
    "deep": "NGC 1317 is a barred spiral: a straight 'bar' of stars crosses its centre and funnels gas inward to a bright ring where fresh stars ignite. Its neat spiral arms are the signature of a still-spinning, gas-rich disk — exactly what Fornax A has lost. That contrast beside its giant neighbour is the lesson: spiral galaxies keep their delicate arms only while left in peace, and a major merger smooths a spiral into the featureless lenticular or elliptical shape of NGC 1316. Both belong to the Fornax Cluster — one of the richest galaxy clusters near us, second only to the Virgo Cluster within about 100 million light-years — sitting in a subgroup on its edge that is slowly falling toward the cluster's heart. The two galaxies may even be brushing past each other, though their uncertain distances leave that unconfirmed.",
    "link": { "url": "https://en.wikipedia.org/wiki/NGC_1317", "label": "NGC 1317 · Wikipedia" }
  },
  {
    "name": "The Drifter",
    "desig": "Gaia DR3 4854637135654636288",
    "role": "Beacon star · mag 11.2",
    "fx": 0.756,
    "fy": 0.292,
    "story": "A fainter marker star over on the right, too dim for the naked eye but easy to spot in the telescope's view. It helps you keep your bearings on this side of the field, well away from the two galaxies. Stars like this one were each measured, one by one, to build the map that places everything in this picture.",
    "deep": "Stars are not fixed in place — each drifts slowly across the sky as it travels through the galaxy, a motion called proper motion. The shifts are tiny, a fraction of an arc-second a year, but real and measurable, which means a precise star map has to be 'propagated' forward to the exact date a photo was taken before the stars will line up with the image. The Gaia mission that catalogued this star tracked that drift for more than a billion stars, and that same careful bookkeeping is what let every star in this Roman image be matched to its true position in the sky.",
    "link": { "url": "https://en.wikipedia.org/wiki/Proper_motion", "label": "How stars drift · Wikipedia" }
  },
  {
    "name": "The Edge Lantern",
    "desig": "Gaia DR3 4854558967249777152",
    "role": "Edge beacon · mag 11.3",
    "fx": 0.022,
    "fy": 0.683,
    "story": "A marker star hugging the far left edge of the frame — reach it and you've panned about as far left as the picture goes. It's a star in our own galaxy, only a few thousand light-years off, yet it floats in front of galaxies tens of millions of light-years beyond. Near and far look side by side, but they're nowhere near each other.",
    "deep": "How do we know this little star sits in front and the ghostly galaxy sits far behind? Distance — measured by parallax, the tiny wobble in a nearby star's apparent position as Earth swings from one side of its orbit to the other across a year. Closer stars wobble more, and Gaia measured that wobble for this star to place it firmly within our own Milky Way. Fornax A lies about 65 million light-years away — thousands of times farther — so a modest foreground star and an entire distant galaxy can share the same corner of a picture while being utterly unrelated in space.",
    "link": { "url": "https://en.wikipedia.org/wiki/Stellar_parallax", "label": "Measuring star distances · Wikipedia" }
  },
  {
    "name": "The Colour Star",
    "desig": "Gaia DR3 4854533128726634624",
    "role": "Beacon star · mag 10.5",
    "fx": 0.522,
    "fy": 0.893,
    "story": "A bright star low and near the middle, a handy landmark along the bottom edge. Look closely at the colours of the stars scattered around it: some shine blue-white, some golden, some reddish. A star's colour is really its temperature — a clue you can read with your own eyes.",
    "deep": "A star's colour is a thermometer: blue-white stars are the hottest, blazing at tens of thousands of degrees; yellow stars like our Sun are middling; and red stars are the coolest. Put a star's colour together with its brightness and you can place it on the Hertzsprung–Russell diagram, the single most useful chart in all of stellar astronomy, which sorts stars by their stage of life. Roman mostly sees red and infrared light, and this picture was processed to look beautiful, so treat its colours as a helpful guide rather than an exact measurement.",
    "link": { "url": "https://en.wikipedia.org/wiki/Stellar_classification", "label": "Colour & temperature · Wikipedia" }
  },
  {
    "name": "The Far Watch",
    "desig": "Gaia DR3 4854422593447672192",
    "role": "Edge beacon · mag 12.0",
    "fx": 0.997,
    "fy": 0.396,
    "story": "A faint marker clinging to the right-hand edge — reach it and you've panned as far right as the frame allows. It looks like just another dot, but a European spacecraft called Gaia measured its exact place in the sky. That catalogue is the secret map behind this whole game.",
    "deep": "Every landmark here is positioned using Gaia, a European Space Agency observatory that spent years spinning in space to chart more than a billion stars in three dimensions, measuring their positions, distances and motions with breathtaking precision. Matching Gaia's catalogue to the stars in a telescope image is how astronomers solve the 'astrometry' — working out exactly which patch of sky every pixel covers. Do that, and you can point at any object and say precisely where it lives; it's the same trick that lets this game drop you onto the right galaxy every single time.",
    "link": { "url": "https://en.wikipedia.org/wiki/Gaia_(spacecraft)", "label": "The Gaia star-mapping mission · Wikipedia" }
  }
]
};
