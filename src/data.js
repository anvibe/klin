export const STUDIO = "Meridian Kiln";

const BASE =
  "https://sngyinqsurktsbngcjoy.supabase.co/storage/v1/object/public/project-assets/8ebf3820-6704-4802-ac48-c371ea88c1d3/site-images/";

export const img = (file) => BASE + file;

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
  project("sun-room", "Sun Room", "Installation film", "Live", "6796cb0b09940a7c1527b9df93631a4d.jpg", "A lone figure walking toward a glowing sphere in a dark hall", { featured: true, headline: ["WE BUILD THE", "SUN INDOORS"] }),
  project("harbour-hymn", "Harbour Hymn", "Music film", "Film", "61e3e07e17c0a0435a545f52818fbe97.jpg", "Cinematic frame from the harbour music film", { featured: true, headline: ["A HARBOUR", "THAT HUMS"] }),
  project("long-night", "Long Night", "Brand film", "Film", "f9f200ea7efcadd66d14ca4a436114c6.jpg", "Frame from the single-take night brand film", { featured: true, headline: ["ONE TAKE,", "LONG NIGHT"] }),
  project("velvet-static", "Velvet Static", "Title sequence", "Titles", "e66d66dbb2eecf526f993b33cc962842.jpg", "Frame from the Velvet Static title sequence", { featured: true, headline: ["STATIC THAT", "FEELS VELVET"] }),
  project("paper-moon", "Paper Moon", "Campaign", "Campaign", "9f9837001d74a1afaf3e0eac2085f59e.jpg", "Frame from the Paper Moon campaign", { featured: true, headline: ["PAPER MOON,", "REAL RALLY"] }),
  project("copper-hours", "Copper Hours", "Commercial", "Campaign", "f4eec85fd38b816df94e217f6d0992a8.jpg", "Still from the Copper Hours commercial"),
  project("salt-and-signal", "Salt and Signal", "Documentary", "Film", "22bfd3e4d92576f69c772e65c48a6084.jpg", "Still from the Salt and Signal documentary"),
  project("blue-corridor", "Blue Corridor", "Fashion film", "Film", "e9136606d4ff50f1e91186936d03aa63.jpg", "Still from the Blue Corridor fashion film"),
  project("open-floor", "Open Floor", "Live event", "Live", "fbc999274b8337199308bf108890ec5f.jpg", "Still from the Open Floor live event"),
  project("quiet-engines", "Quiet Engines", "Product launch", "Campaign", "7b97abed8419472f43c06859ab7b378c.jpg", "Still from the Quiet Engines launch film"),
  project("the-long-way-round", "The Long Way Round", "Short film", "Film", "7169365f437ba53317566654ee324af2.jpg", "Still from The Long Way Round short film"),
];

// The three accents take turns down the project list. Set `accent` on a project to override.
const turns = Object.values(accents);
projects.forEach((p, i) => (p.accent ??= turns[i % turns.length]));

export const onSet = [
  { src: img("698ffc435b3214e4083f4535ec70d5b1.jpg"), alt: "Crew member on set between takes", cap: "Between takes, night two" },
  { src: img("a712dfc92bb178a41ab5c0334145904e.jpg"), alt: "Crew member watching a monitor", cap: "Watching the monitor" },
  { src: img("0f4963caa8706032a3084de61b454bed.jpg"), alt: "Crew member in blue set light", cap: "Blue hour, stage four" },
];

export const aboutImage = {
  src: img("097babfa4022d3dd80385d85adda1a01.jpg"),
  alt: "Wide view of the studio floor during a shoot",
};

export const services = [
  { name: "Creative", text: "Concept, script and design. We start with one strong idea and test it until it holds up on a screen." },
  { name: "Production", text: "Directors, camera, light and sets. A small crew that stays close to the work from the first day to the last." },
  { name: "Post", text: "Edit, grade, sound and visual effects under one roof, so the film you approved is the film you receive." },
];
