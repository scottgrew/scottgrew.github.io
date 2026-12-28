// The site's words live here, except each project page's write-up, which is
// that project's README (minus build steps) in src/content/readmes/<slug>.md.
// Each summary is the page's search and link-preview description.

export type SiteLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  demo?: { src: string; width: number; height: number; label: string; caption: string };
  summary: string;
  code: string;
};

const github = "https://github.com/scottgrew";

export const home = {
  name: "Scott Grew",
  subtitle: "Computer science at USC",
  links: [
    { label: "GitHub", href: github },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/scottgrew" },
    { label: "Contact", href: "/contact/" },
  ] satisfies SiteLink[],
};

// The contact form posts to Web3Forms, which forwards each message to
// Scott's inbox. The access key is send-only and reaches the browser by
// design, but it is kept out of the repository: builds read it from
// NEXT_PUBLIC_WEB3FORMS_KEY (.env.local on Scott's Mac, a GitHub Actions
// secret for the published site). Without it the form says it isn't
// connected instead of pretending to send.
export const contact = {
  title: "Contact",
  description: "Contact Scott Grew.",
  endpoint: "https://api.web3forms.com/submit",
  accessKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "",
};

export const about = {
  title: "About",
  // Exported at 256px on purpose: shown small, never enlargeable.
  portrait: { src: "/media/headshot.jpg", alt: "Scott Grew" },
  body: [
    "I'm a master's student in computer science at USC. Most of my time goes to software that lets machines move on their own, which means reading their sensors, keeping track of what's around them and working out what to do next. The work pulls together machine learning, robotics and control theory, and lately most of it has been about driving.",
  ],
};

export const projects: Project[] = [
  {
    slug: "throughline",
    title: "Throughline",
    demo: {
      src: "/media/throughline-street.mp4",
      width: 960,
      height: 492,
      label: "A lidar scan of a city street followed from behind the self-driving car, with tracked cars in blue boxes, pedestrians in orange boxes and cyclists in green boxes, each numbered, and a white line ahead of each moving one",
      caption: "Blue boxes are tracked cars, orange boxes are pedestrians and green boxes are cyclists, each with the ID the tracker keeps on it. The white line is where the tracker expects it to be over the next 3 seconds.",
    },
    summary: "A self-driving car's lidar sweeps the street about ten times a second, and each sweep comes back as a new set of boxes: a car here, a person there. Nothing says which box in this sweep is which box from the last one.",
    code: `${github}/ThroughLine-LiDar_Tracker`,
  },
  {
    slug: "motionnet",
    title: "MotionNet",
    demo: {
      src: "/media/motionnet.gif",
      width: 720,
      height: 548,
      label: "A busy intersection from above, with orange paths curving ahead of the cars MotionNet is predicting",
      caption: "Orange boxes are the cars MotionNet is predicting, and the orange lines are its possible paths for each. The boxes then move as they actually did. The white box is the self-driving car.",
    },
    summary: "MotionNet watches one second of a real street scene and predicts where every car, cyclist and pedestrian will be over the next eight seconds.",
    code: `${github}/MotionNet-avPrediction`,
  },
  {
    slug: "planner",
    title: "Lattice Planner",
    demo: {
      src: "/media/planner-drive.gif",
      width: 900,
      height: 473,
      label: "A green car turning through a junction among blue cars, followed from behind, beside a plot of its speed against the human driver's",
      caption: "Green is the planner's car and the path it drove. Purple is what the human driver did in the recording. Blue boxes are the other road users.",
    },
    summary: "Lattice Planner drives a car through recorded street scenes. Every tenth of a second it plans the next eight seconds: which lanes to follow, how fast to go around the other road users, and when to shift sideways past something in the lane.",
    code: `${github}/Lattice-Planner`,
  },
  {
    slug: "go1",
    title: "Go1 Walking MPC",
    demo: {
      src: "/media/go1-walk.gif",
      width: 900,
      height: 506,
      label: "A grey four-legged robot walking across a grid floor, with coloured lines ahead of its feet, beside plots of trunk height, distance walked and foot force",
      caption: "The grey robot is the simulated one, and the coloured lines are the foot paths it plans.",
    },
    summary: "A simulated Unitree Go1 robot dog walks to a target. It replans its next steps about 55 times a second while a separate controller sends joint commands 333 times a second.",
    code: `${github}/Go1-Walking-MPC`,
  },
  {
    slug: "glidepath",
    title: "Glidepath",
    demo: {
      src: "/media/glidepath-landing.gif",
      width: 900,
      height: 506,
      label: "A small high-wing aircraft seen from behind as it descends to a runway and stops, with an arrow showing wind from the left, beside plots of height, airspeed and distance from the centerline",
      caption: "The landing in a 10 knot crosswind, at twice real speed. The orange line is the path flown and the green arrow is the wind.",
    },
    summary: "Glidepath flies a small plane in a flight simulator by itself, from takeoff to a stop on the runway, including landings in a crosswind. It flies on the position and attitude its own simulated sensors give it.",
    code: `${github}/glidepath`,
  },
  {
    slug: "showdown",
    title: "Showdown",
    demo: {
      src: "/media/showdown-flop-strategy.gif",
      width: 1280,
      height: 660,
      label: "Two grids of the solver's card against the flop card. Every cell starts split evenly between its actions and settles as training runs: check or bet when first to act, and fold, call or raise when facing a bet",
      caption: "The strategy forming over 409.6 million hands of self-play. Each cell is one of its cards against one flop card, split by how often it takes each action: blue folds, green checks or calls, red bets or raises.",
    },
    summary: "Showdown learns to play Rhode Island Hold'em, a two-player poker game, by playing against itself. Even a perfect opponent wins under 1% of the minimum bet per hand against the strategy it learns.",
    code: `${github}/Showdown-Rhode-Island-Solver`,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const cv = {
  title: "CV",
  pdf: "/cv/scott-grew-resume.pdf",
  image: "/cv/resume.png",
};

export const projectsPage = {
  title: "Projects",
  description: "Projects by Scott Grew.",
};

export const navItems: SiteLink[] = [
  { label: "Projects", href: "/projects/" },
  { label: "About", href: "/about/" },
  { label: "CV", href: "/cv/" },
];

// The view-transition name a nav button shares with its page's title.
export function titleTransition(href: string) {
  return `title-${href.replaceAll("/", "")}`;
}
