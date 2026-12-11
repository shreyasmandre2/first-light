/* ===========================================================================
   DATASET - Milky Way Galactic Center (Roman Space Telescope first light, 7 Dec 2026)
   One bundle per image. Positions fx,fy = fraction of image (0..1, top-left),
   placed by a validated WCS (STScI AVM + Gaia DR3). Landmark stories/designations
   carried verbatim from the processed image bundle (images/galactic-center/landmarks.json).
   The engine (panels.html) reads everything below; adding another Roman image
   means dropping a sibling file like data/<id>.js - no engine changes.
   =========================================================================== */
window.DATASETS = window.DATASETS || {};
window.DATASETS['galactic-center'] = {
  id: 'galactic-center',
  // image served to OpenSeadragon: the bundled display JPEG (portable, works in an
  // artifact sandbox). For the website, point tileSources at the DZI pyramid instead
  // (tiles don't exist yet for this image; the dzi path is forward metadata, harmless).
  image: { tileSources: 'https://shreyasmandre2.github.io/first-light-tiles-c/galactic-center/galactic-center.dzi', dzi: 'https://shreyasmandre2.github.io/first-light-tiles-c/galactic-center/galactic-center.dzi' },
  grid: { cols: 6, rows: 4 },
  stopPx: 26,
  orientation: { note: 'north points down and to the right, east points up and to the right - strongly rotated field' },
  intro: {
    kicker: 'Roman Space Telescope · Milky Way Galactic Center',
    title: 'THE GALACTIC HEART',
    lede: 'This is the crowded heart of our own galaxy, where hundreds of millions of stars blaze around a sleeping giant black hole. Dive into a square and it opens into more squares - from the whole core down to the very spot where the monster hides.',
    headsUp: "Heads up, navigator: this field is strongly rotated - <b>north points down and to the right, not up</b> (and east points up and to the right). Real sky-readers always check which way is north before reading a chart."
  },
  credit: {
    html: 'Image: <a href="https://science.nasa.gov/asset/roman/galactic-center/" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline">NASA, STScI, Caltech/IPAC</a> · Nancy Grace Roman Space Telescope · first light, 7 Dec 2026',
    source: 'https://science.nasa.gov/asset/roman/galactic-center/'
  },
  landmarks: [
  {
    "name": "The Lighthouse",
    "desig": "Gaia DR3 4057701830728920064",
    "role": "Beacon star · brightest here · mag 4.3",
    "fx": 0.807,
    "fy": 0.698,
    "story": "The brightest single star in the whole view — your lighthouse. Spot it first, because once you know where this one sits, every other landmark is easier to find. It is a nearby star sitting in front of the galaxy's crowded heart.",
    "deep": "This is the brightest star in the frame, near fourth magnitude — just bright enough to catch with the unaided eye from a dark sky. Its twelve spikes aren't real: they're diffraction from the six struts that hold Roman's mirror — each strut throws two spikes — so every bright star here wears the same twelve-pointed badge. Remember the scale of what surrounds it — this single picture is a 10-gigapixel mosaic stitched from 28 separate Roman exposures and holds more than 300 million stars. Navigators always pick the one brightest beacon first, then describe everything else by where it lies relative to that anchor.",
    "link": { "url": "https://en.wikipedia.org/wiki/Diffraction_spike", "label": "Why bright stars have spikes · Wikipedia" }
  },
  {
    "name": "The Top Lantern",
    "desig": "Gaia DR3 4055974566725293184",
    "role": "Beacon star · mag 6.6",
    "fx": 0.070,
    "fy": 0.172,
    "story": "A steady star up in the corner, too faint for your eye but easy in the telescope. NASA spotted the glowing rings of dying stars — planetary nebulae — tucked into this upper-left edge of the image.",
    "deep": "Why does the Galactic Center look so clotted and dark? Thick clouds of interstellar dust sit between us and it, soaking up visible light. Infrared light slips through that dust far better than the light our eyes use, which is exactly why Roman studies the galaxy's heart in infrared — it can pick out individual stars that would be completely hidden in an ordinary photograph. The faint, ghostly shells NASA found near this corner are planetary nebulae: the puffed-off outer layers of Sun-like stars nearing the ends of their lives.",
    "link": { "url": "https://en.wikipedia.org/wiki/Infrared_astronomy", "label": "Seeing through dust in infrared · Wikipedia" }
  },
  {
    "name": "The High Marker",
    "desig": "Gaia DR3 4056455637465455488",
    "role": "Beacon star · mag 7.2",
    "fx": 0.453,
    "fy": 0.160,
    "story": "A marker star along the top of the field. Pairing a fainter star like this with a bright one nearby is a classic way to 'star-hop' and keep your place as you explore.",
    "deep": "Astronomers rate how bright a star looks with a scale called apparent magnitude, and it runs backwards: the smaller the number, the brighter the star. Our eyes can just reach about magnitude 6 under a truly dark sky, so this star near magnitude 7 is a touch too faint to see unaided — but easy for a telescope. The scale is also logarithmic, which means each step of 5 magnitudes is a brightness change of exactly 100 times.",
    "link": { "url": "https://en.wikipedia.org/wiki/Apparent_magnitude", "label": "How star brightness is measured · Wikipedia" }
  },
  {
    "name": "The Upper Spark",
    "desig": "Gaia DR3 4057366063061960448",
    "role": "Beacon star · mag 7.6",
    "fx": 0.790,
    "fy": 0.206,
    "story": "A fainter spark high on the right side of the view. Stars come in different colours, and the colour is really a clue to how hot each one is.",
    "deep": "A star's colour is a thermometer: blue-white stars are the hottest, at tens of thousands of degrees; yellow stars like our Sun are middling; red stars are the coolest. Astronomers read a star's temperature straight from its colour, and colour plus brightness places it on the Hertzsprung-Russell diagram, the most useful chart in all of stellar astronomy. One caution: this image was processed for beauty and to cut through the dust, so treat its colours here as a guide, not a precise measurement.",
    "link": { "url": "https://en.wikipedia.org/wiki/Stellar_classification", "label": "Colour & temperature · Wikipedia" }
  },
  {
    "name": "The Left Guard",
    "desig": "Gaia DR3 4056874620022245760",
    "role": "Beacon star · mag 7.5",
    "fx": 0.241,
    "fy": 0.467,
    "story": "A guard star over on the left, handy for keeping your bearings down this side of the view. Notice how the whole scene is threaded with dark lanes — that's dust, not empty space.",
    "deep": "The dark rivers winding through this image aren't gaps between the stars; they're clouds of interstellar dust blocking the light behind them. Dust doesn't just dim starlight, it reddens it — it scatters blue light more than red, so stars seen through it look redder than they truly are, the same reason our Sun turns orange at sunset. Toward the Galactic Center the dust piles up so thickly that it dims the view by the equivalent of tens of magnitudes, which is why so much of the real action stays hidden until you look in infrared.",
    "link": { "url": "https://en.wikipedia.org/wiki/Extinction_(astronomy)", "label": "How dust dims & reddens starlight · Wikipedia" }
  },
  {
    "name": "The Low Lantern",
    "desig": "Gaia DR3 4060032589289414016",
    "role": "Beacon star · mag 6.5",
    "fx": 0.004,
    "fy": 0.901,
    "story": "A bright lantern down in the lower-left corner — a good anchor for the bottom of the field. Stars like this one sit fairly close to us, in front of the galaxy's far-off core.",
    "deep": "How do we know some stars float in the foreground while the Galactic Center lies far beyond? Distance — and the main way to measure it is parallax. As Earth circles the Sun each year, nearby stars appear to shift back and forth a tiny amount against the far background; the bigger the shift, the closer the star. The Gaia mission measured this for well over a billion stars. The galaxy's heart lies roughly 26,000 light-years away, so a bright nearby star and the crowded core can sit side by side in this picture yet be nowhere near each other in space.",
    "link": { "url": "https://en.wikipedia.org/wiki/Stellar_parallax", "label": "Measuring star distances · Wikipedia" }
  },
  {
    "name": "The Far Watcher",
    "desig": "Gaia DR3 4060812791489843072",
    "role": "Beacon star · mag 7.2",
    "fx": 0.996,
    "fy": 0.920,
    "story": "A marker star right at the far corner — reach it and you've gone as far as the picture goes. NASA found a newborn star in this lower-right region firing jets of gas out into space.",
    "deep": "Stars are not fixed; each one drifts slowly across the sky, a motion astronomers call proper motion, and missions like Gaia track those tiny year-by-year shifts with great precision. Roman will push this further with its Galactic Bulge Time-Domain Survey, revisiting slices of the Galactic Center every 12 minutes for hundreds of days, watching hundreds of millions of stars for tell-tale flickers that betray orbiting planets. The jets NASA spotted nearby come from a Herbig-Haro object — a brand-new star still buried in its birth cloud, blasting twin beams of gas into space as it forms.",
    "link": { "url": "https://en.wikipedia.org/wiki/Proper_motion", "label": "How stars drift across the sky · Wikipedia" }
  },
  {
    "name": "The Star Swarm",
    "desig": "Arches Cluster",
    "role": "One of the densest star clusters known",
    "fx": 0.455,
    "fy": 0.643,
    "story": "A tight swarm of thousands of young stars, packed closer together than almost anywhere else in the whole galaxy. If you lived on a world inside it, your night sky would blaze with countless brilliant stars. It hides right near the galaxy's centre.",
    "deep": "The Arches Cluster is one of the densest star clusters known in the Milky Way, lying only about 100 light-years from the Galactic Center and just 2.5 million years young. Packed into a few light-years are roughly 150 enormous, searingly hot stars — some around 100 times the Sun's mass — along with many thousands of smaller ones. Thick dust hides it completely in ordinary light, so it was discovered and is studied in infrared, X-ray and radio. Crowded, violent nurseries like this one let astronomers test how the very heaviest stars manage to form at all.",
    "link": { "url": "https://en.wikipedia.org/wiki/Arches_Cluster", "label": "The Arches Cluster · Wikipedia" }
  },
  {
    "name": "The Giant Lamp",
    "desig": "Pistol Star · V4647 Sgr",
    "role": "One of the most luminous stars in the galaxy",
    "fx": 0.467,
    "fy": 0.617,
    "story": "One single star here pours out the light of well over a million Suns — one of the brightest stars in the entire galaxy. It has blown off a glowing cloud shaped a bit like a pistol, which is how it got its name. Thick dust is the only reason it isn't an easy star to spot with your own eyes.",
    "deep": "The Pistol Star (catalogued V4647 Sgr) is a candidate luminous blue variable — a rare, unstable heavyweight shining about 1.6 million times as bright as the Sun and weighing perhaps a hundred solar masses today, having likely started with far more. It sits inside the Quintuplet, another extreme young cluster near the Galactic Center. The 'Pistol Nebula' wrapped around it is gas the star flung off in violent outbursts, its largest shell about 4 light-years across. Buried behind roughly 25 magnitudes of dust, it stays invisible to the eye even though it is bright enough to be seen from 25,000 light-years away — one more reason the galaxy's heart is explored in infrared.",
    "link": { "url": "https://science.nasa.gov/asset/hubble/the-pistol-star-a-brilliant-star-in-milky-ways-core/", "label": "The Pistol Star · NASA/Hubble" }
  },
  {
    "name": "The Monster's Lair",
    "desig": "Sgr A*",
    "role": "A supermassive black hole's hiding place",
    "fx": 0.395,
    "fy": 0.624,
    "story": "You've reached the monster at the heart of our galaxy — a black hole as heavy as about four million Suns. You can't actually see it: a black hole gives off no light of its own, and thick dust hides this very spot in ordinary pictures. The fiery orange crowd of stars all around marks exactly where it lurks.",
    "deep": "Sagittarius A* is the supermassive black hole at the centre of the Milky Way, about 4.3 million times the Sun's mass and roughly 26,000 light-years away. We know it's there because astronomers watched stars such as S2 whip around an invisible point in tight, fast orbits — work that won Reinhard Genzel and Andrea Ghez a share of the 2020 Nobel Prize in Physics. In 2022 the Event Horizon Telescope made the first real image of it, using radio waves (which slip through the dust) gathered by telescopes all across Earth. In visible light it's buried under about 25 magnitudes of dust, so even Roman's sharp infrared eyes reveal only the swarming stars around it, not the black hole itself — this landmark simply marks where the monster sleeps.",
    "link": { "url": "https://en.wikipedia.org/wiki/Sagittarius_A*", "label": "Sagittarius A*, our black hole · Wikipedia" },
    "isTarget": true
  }
]
};
