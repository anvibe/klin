export const STUDIO = "Meridian Kiln";

// Pictures live in public/images.
export const img = (file) => `${import.meta.env.BASE_URL}images/${file}`;

export const accents = { lime: "#D4FF3F", amber: "#FFB224", cobalt: "#5B82FF" };

export const categories = ["Film", "Campaign", "Titles", "Live"];

// One list for every project. `featured` puts it in the home carousel (with `headline`),
// Fill in description, client, year,
// credits and stills when you have them; the project page shows placeholders until then.
const project = (slug, title, kind, category, file, alt, extra = {}) => ({
  slug, title, kind, category, src: img(file), alt,
  description: "", client: "", year: "", credits: "", stills: [], ...extra,
});

export const projects = [
  project("sun-room", "Sun Room", "Installation film", "Live", "sun-room.jpg", "A lone figure walking toward a huge glowing sphere in a dark industrial hall", { featured: true, headline: ["WE BUILD THE", "SUN INDOORS"] }),
  project("harbour-hymn", "Harbour Hymn", "Music film", "Film", "harbour-hymn.jpg", "A singer and a camera operator on a harbour quay at blue hour", { featured: true, headline: ["A HARBOUR", "THAT HUMS"] }),
  project("long-night", "Long Night", "Brand film", "Film", "long-night.jpg", "A runner crossing a city street at night, followed by a camera operator", { featured: true, headline: ["ONE TAKE,", "LONG NIGHT"] }),
  project("velvet-static", "Velvet Static", "Title sequence", "Titles", "velvet-static.jpg", "A woman watching an old television in front of a red velvet curtain", { featured: true, headline: ["STATIC THAT", "FEELS VELVET"] }),
  project("paper-moon", "Paper Moon", "Campaign", "Campaign", "paper-moon.jpg", "A crew raising a giant lit moon on cables in the desert", { featured: true, headline: ["PAPER MOON,", "REAL RALLY"] }),
  project("copper-hours", "Copper Hours", "Commercial", "Campaign", "copper-hours.jpg", "Hands polishing a copper vessel under a workshop lamp"),
  project("salt-and-signal", "Salt and Signal", "Documentary", "Film", "salt-and-signal.jpg", "A person holding an antenna on salt flats under dark clouds"),
  project("blue-corridor", "Blue Corridor", "Fashion film", "Film", "blue-corridor.jpg", "A woman in a long coat walking down a blue-lit corridor"),
  project("open-floor", "Open Floor", "Live event", "Live", "open-floor.jpg", "Dancers under a lighting rig in a warehouse, surrounded by an audience"),
  project("quiet-engines", "Quiet Engines", "Product launch", "Campaign", "quiet-engines.jpg", "A black electric motorcycle on a turntable in a dark studio"),
  project("the-long-way-round", "The Long Way Round", "Short film", "Film", "the-long-way-round.jpg", "A traveller beside a green vintage car on a mountain road at dusk"),
];

// The three accents take turns down the project list. Set `accent` on a project to override.
const turns = Object.values(accents);
projects.forEach((p, i) => (p.accent ??= turns[i % turns.length]));

export const onSet = [
  { src: img("between-takes.jpg"), alt: "A crew member resting on an equipment case between takes", cap: "Between takes, night two" },
  { src: img("monitor.jpg"), alt: "A director leaning in to watch a small monitor", cap: "Watching the monitor" },
  { src: img("blue-hour-set.jpg"), alt: "A camera operator silhouetted in blue set light", cap: "Blue hour, stage four" },
];

export const aboutImage = {
  src: img("studio-floor.jpg"),
  alt: "Wide view of the studio floor during a shoot",
};

export const services = [
  { name: "Creative", text: "Concept, script and design. We start with one strong idea and test it until it holds up on a screen." },
  { name: "Production", text: "Directors, camera, light and sets. A small crew that stays close to the work from the first day to the last." },
  { name: "Post", text: "Edit, grade, sound and visual effects under one roof, so the film you approved is the film you receive." },
];
