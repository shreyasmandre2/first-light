/* ===========================================================================
   DATASET - Orion Nebula / M42 (Roman Space Telescope first light, 7 Dec 2026)
   One bundle per image. Positions fx,fy = fraction of image (0..1, top-left),
   placed by a validated WCS (STScI AVM + Gaia DR3). Landmark stories/designations
   carried verbatim from the processed image bundle (images/orion-nebula/landmarks.json).
   The engine (panels.html) reads everything below; adding another Roman image
   means dropping a sibling file like data/<id>.js - no engine changes.
   =========================================================================== */
window.DATASETS = window.DATASETS || {};
window.DATASETS['orion-nebula'] = {
  id: 'orion-nebula',
  // image served to OpenSeadragon: the bundled display JPEG (portable, works in an
  // artifact sandbox). For the website, point tileSources at the DZI pyramid instead
  // (tiles don't exist yet for this image; the dzi path is forward metadata, harmless).
  image: { tileSources: 'https://shreyasmandre2.github.io/first-light-tiles-a/orion-nebula/orion-nebula.dzi', dzi: 'https://shreyasmandre2.github.io/first-light-tiles-a/orion-nebula/orion-nebula.dzi' },
  grid: { cols: 6, rows: 4 },
  stopPx: 26,
  orientation: { note: 'north points up and to the right (tilted ~30 deg), east points up and to the left' },
  intro: {
    kicker: 'Roman Space Telescope · Orion Nebula',
    title: 'THE STELLAR NURSERY',
    lede: 'The closest great star-factory to Earth, where newborn suns set alight the gas that made them. Dive into a square and it opens into more squares - from the whole nebula down to the four blazing stars at its heart.',
    headsUp: "Heads up, navigator: this field is tilted - <b>north points up and to the right, not straight up</b> (about 30 deg over), with east toward the upper-left. Real sky-readers always check which way is north before reading a chart."
  },
  credit: {
    html: 'Image: <a href="https://science.nasa.gov/asset/roman/orion-nebula/" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline">NASA, STScI, Caltech/IPAC</a> · Nancy Grace Roman Space Telescope · first light, 7 Dec 2026',
    source: 'https://science.nasa.gov/asset/roman/orion-nebula/'
  },
  landmarks: [
  {
    "name": "The Trapezium",
    "desig": "θ¹ Orionis C · the Trapezium Cluster",
    "role": "Newborn OB star cluster · the nebula's engine",
    "fx": 0.526,
    "fy": 0.497,
    "story": "These few brilliant young stars, crammed into a space narrower than the full Moon, are the engine of the whole nebula — their fierce light is what makes everything around them glow. Astronomers call them the Trapezium because the brightest four sit in a tidy four-cornered shape, and they are only a million or two years old: newborns, as stars go. Reaching them is your mission — the blazing heart of Orion.",
    "deep": "The Trapezium is a tight knot of massive newborn stars at the core of the nebula, and the hottest, θ¹ Orionis C, is an O-type star pouring out ultraviolet light far more intense than the Sun's whole output. That flood of UV rips electrons off the surrounding hydrogen and makes most of the nebula fluoresce — the gas glows because these few stars light it. When the Hubble Space Telescope looked here in 1993 it resolved proplyds: well over a hundred baby solar systems, each a disk of gas and dust around a young star, caught being slowly boiled away by the Trapezium's radiation. Orion is where we learned that planets build themselves inside disks like these, and that a harsh stellar neighbourhood can erode a disk before its planets are even finished.",
    "link": {
      "url": "https://science.nasa.gov/missions/hubble/nasas-hubble-space-telescope-discovers-protoplanetary-disks-around-newly-formed-stars/",
      "label": "Hubble's planet-forming disks in Orion · NASA"
    },
    "isTarget": true
  },
  {
    "name": "The Orion Bar",
    "desig": "The Orion Bar (photodissociation region)",
    "role": "Ionization front · the textbook PDR",
    "fx": 0.502,
    "fy": 0.507,
    "story": "Reaching out from the Trapezium is a glowing ridge called the Orion Bar — the edge of the great cloud where the newborn stars' light is burning its way into the gas. Picture a beach where a tide of starlight breaks against the dark, lighting it up grain by grain as it advances. The Webb telescope zoomed right in here in 2023 to watch star-stuff being taken apart atom by atom.",
    "deep": "The Orion Bar is the most famous photodissociation region (PDR) in the sky: a wall of gas about two arc-minutes southeast of the Trapezium, seen almost edge-on, where ultraviolet light from θ¹ Orionis C crashes into the dense Orion Molecular Cloud. The light works in layers — first an ionisation front, where UV tears electrons off hydrogen, then a dissociation front just behind it, where gentler light snaps molecules apart, so over a short distance the gas changes from ionised to atomic to molecular. In 2023 the James Webb Space Telescope mapped the Bar in infrared and even caught a planet-forming disk being eaten away by the radiation, laying bare in fine detail how starlight chemically carves a stellar nursery.",
    "link": {
      "url": "https://esawebb.org/news/weic2315/",
      "label": "Webb's view of the Orion Bar · ESA/Webb"
    }
  },
  {
    "name": "De Mairan's Nebula",
    "desig": "Messier 43 · NGC 1982",
    "role": "The nebula's second glowing lobe (H II region)",
    "fx": 0.532,
    "fy": 0.42,
    "story": "Just north of the main glow sits a smaller, rounder cloud, fenced off by a dark lane of dust — like a comma set beside a bright paragraph. It has its own single hot star shining at its centre, and for a long time people assumed it was part of the big nebula, until a French scientist noticed back in the 1700s that it was really a cloud of its own.",
    "deep": "M43 is a separate H II region — a pocket of hydrogen set aglow by ultraviolet light — but where the main nebula answers to the whole Trapezium, M43 is lit by a single hot young star, NU Orionis (HD 37061). One hot star ionises a roughly spherical zone of gas around it, a bubble astronomers call a Strömgren sphere, whose size depends on how many ultraviolet photons the star emits and how dense the gas is; NU Orionis is a hot B-type star, powerful enough to inflate this smaller lobe. The dark lane that seems to split M43 from M42 isn't empty space at all — it's a nearer curtain of cold dust, part of the same giant cloud, blocking the light behind it.",
    "link": {
      "url": "https://en.wikipedia.org/wiki/Messier_43",
      "label": "Messier 43 (De Mairan's Nebula) · Wikipedia"
    }
  },
  {
    "name": "The Running Man",
    "desig": "NGC 1977 · NGC 1973 · NGC 1975",
    "role": "Reflection nebula",
    "fx": 0.669,
    "fy": 0.205,
    "story": "High in the view floats a ghostly blue cloud with a dark shape in its middle that looks like a person in mid-stride — that's how it earned its nickname. Unlike the pink nebula below, this one makes no light of its own: it's dust catching and scattering the blue glow of a bright nearby star, the way mist lights up around a streetlamp.",
    "deep": "The Running Man is mostly a reflection nebula: its soft blue colour isn't glowing gas but starlight bouncing off tiny dust grains, and blue light scatters more readily than red — the very same physics that paints the daytime sky blue. Most of that light comes from the hot star 42 Orionis (c Orionis), a B-type star too cool to make much hydrogen glow but bright enough to light the surrounding dust. The dark 'running man' figure is a lane of thicker dust in front, and the whole group (NGC 1973, 1975 and 1977) caps the northern end of the same Orion star-forming region — a neat reminder that one giant cloud can shine by emission in one spot and by reflection in another.",
    "link": {
      "url": "https://en.wikipedia.org/wiki/Running_Man_Nebula",
      "label": "The Running Man Nebula (NGC 1977) · Wikipedia"
    }
  },
  {
    "name": "The Sword Tip",
    "desig": "Iota Orionis (ι Ori) · Hatysa · Na'ir al Saif · Gaia DR3 3017190546641718144",
    "role": "Brightest star in the frame · mag 2.8",
    "fx": 0.353,
    "fy": 0.741,
    "story": "This is the brightest star in the whole picture — bright enough to catch with your own eyes from a backyard. It marks the very tip of Orion's Sword, the short row of stars that dangles below the three stars of Orion's Belt. Its old Arabic name, Na'ir al Saif, means 'the bright one of the sword.'",
    "deep": "The Sword Tip is a heavyweight: at its core is a pair of massive, scorching stars — an O-type giant and a hot B-type companion — swinging around each other on a stretched 29-day orbit and together outshining the Sun tens of thousands of times over. At apparent magnitude 2.8 it is by far the brightest point in this frame, and it anchors the Sword of Orion, the fuzzy patch below the Belt that, looked at closely, turns out to be this entire nebula. Stars this massive burn through their fuel in only a few million years before ending as supernovae, so the brightest beacon here is also one of the shortest-lived.",
    "link": {
      "url": "https://en.wikipedia.org/wiki/Iota_Orionis",
      "label": "Iota Orionis (Hatysa) · Wikipedia"
    }
  },
  {
    "name": "The Left Lantern",
    "desig": "Gaia DR3 3017175462715713920",
    "role": "Beacon star · mag 5.7",
    "fx": 0.159,
    "fy": 0.736,
    "story": "A lone star out on the left, just bright enough to glimpse without a telescope. Let it keep your bearings on this side of the picture — a calm, steady marker well away from the crowded, glowing centre.",
    "deep": "How do we know which of these stars really live inside the nebula and which only happen to line up with it from where we sit? Distance — and the measuring stick is parallax. As Earth loops around the Sun, a nearby star appears to shift back and forth by a hair against the far-off background, and the closer the star, the wider the shift; the Gaia spacecraft measured that tiny wobble for nearly two billion stars. A foreground star can look identical to one buried deep in the nebula yet sit thousands of light-years nearer — which is exactly how astronomers untangle the three-dimensional shape of a knotty region like Orion.",
    "link": {
      "url": "https://en.wikipedia.org/wiki/Stellar_parallax",
      "label": "Measuring star distances · Wikipedia"
    }
  },
  {
    "name": "The High Lookout",
    "desig": "Gaia DR3 3017389558256819200",
    "role": "Beacon star · mag 7.6",
    "fx": 0.222,
    "fy": 0.105,
    "story": "A fainter star riding high in the frame — too dim for the naked eye, but crisp through a telescope. Pairing a faint star like this with a brighter one close by is a classic way to 'star-hop' across a crowded field.",
    "deep": "Stars aren't pinned to the sky — each one drifts, a slow slide astronomers call proper motion as the star travels its own orbit around the Galaxy. The shifts are tiny, usually a small fraction of an arc-second a year, but real and measurable, so a precise catalogue like Gaia's has to be 'propagated' forward to the exact date a picture was taken before its stars will line up with the image. Placing every star correctly on this Roman mosaic meant nudging each catalogue position along to late 2026, the moment the shutter opened.",
    "link": {
      "url": "https://en.wikipedia.org/wiki/Proper_motion",
      "label": "How stars drift · Wikipedia"
    }
  },
  {
    "name": "The Right Sentinel",
    "desig": "Gaia DR3 3209600030620656512",
    "role": "Beacon star · mag 6.8",
    "fx": 0.811,
    "fy": 0.271,
    "story": "A dependable marker star over on the right, easy to recover once you've learned the centre. Everything shining in this picture was born out of an invisible cloud far larger than anything your eyes can pick out here.",
    "deep": "Behind and all around the bright nebula lies something no eye can see: the Orion Molecular Cloud, a vast, cold store of hydrogen gas and dust reaching far past the edges of this frame. Giant molecular clouds like it are the birthplaces of every star — gravity gathers their densest knots until the knots collapse, heat up, and spark into new suns. The glowing nebula is really just the thin, lit-up skin of this enormous dark cloud, the part the newborn Trapezium stars have blown clear and set aflame; most of the cloud stays dark, quietly assembling the next generation of stars.",
    "link": {
      "url": "https://en.wikipedia.org/wiki/Molecular_cloud",
      "label": "Giant molecular clouds · Wikipedia"
    }
  },
  {
    "name": "The Low Lantern",
    "desig": "HD 36960 · HR 1887 · Gaia DR3 3017187866581304832",
    "role": "Bright beacon star · mag 4.7",
    "fx": 0.375,
    "fy": 0.813,
    "story": "A bright blue-white star low in the frame, easy to spot with the unaided eye from a dark backyard. Low markers like this tell you when you've travelled down toward the bottom edge of the picture — it's a hot young star belonging to a little cluster in front of the nebula.",
    "deep": "Astronomers rank brightness on the magnitude scale, and it hides two surprises worth knowing: it runs backwards, so smaller numbers mean brighter stars, and it is 'logarithmic,' meaning every 5 steps stands for a hundredfold change in light. This star, HD 36960, shines at magnitude 4.7 — about six times fainter than the brilliant Sword Tip nearby at magnitude 2.8, even though both are easy naked-eye stars. Reading those numbers is the first real skill of sky navigation, and it's how you'll rank every beacon in this view.",
    "link": {
      "url": "https://en.wikipedia.org/wiki/Apparent_magnitude",
      "label": "The magnitude scale · Wikipedia"
    }
  },
  {
    "name": "The Edge Watcher",
    "desig": "Gaia DR3 3209594292544440192",
    "role": "Beacon star · mag 8.7",
    "fx": 0.972,
    "fy": 0.462,
    "story": "A faint marker right out at the picture's edge — once you reach it, you've panned about as far right as the image goes. But the most dramatic stars in Orion are ones you can't see here at all.",
    "deep": "Some of Orion's most important stars send us almost no visible light, because they're still swaddled inside the dusty cloud and dust blocks ordinary light. Tucked behind the glowing nebula, just a whisker from the Trapezium, hide deeply buried newborn giants — the Becklin–Neugebauer object and the surrounding Kleinmann–Low nebula — found in 1967 only because they shine in infrared light, which slips through dust far more easily than visible light can. That's exactly why a telescope like Roman watches in the infrared: it can see straight into the dark cocoons where the youngest, most hidden stars are still taking shape, utterly invisible to our eyes.",
    "link": {
      "url": "https://en.wikipedia.org/wiki/Infrared_astronomy",
      "label": "Why we need infrared · Wikipedia"
    }
  }
]
};
