/*
  The scroll film on the home page: the stops it holds on, and the hops that fly between them.
  components/FilmScroll.tsx plays it. The scroll sets where the film should be, and a playhead
  follows at a speed that keeps every flight watchable, waiting at a clip until it has loaded.

  To add a clip to a hop:
    1. scripts/film-encode.sh <source.mp4> <name>   (writes public/film/clips/<name>-*)
    2. On that hop below, set kind "video" and clip "<name>".
  A hop with no clip, or whose files are missing, falls back to a still cross-fade.

  The first stop is the live planet with the CubeSat, framed exactly as the first clip's
  first frame. Its still is that frame, used by reduced motion and when WebGL can't run.

  A pass stop is a place the film flies through without resting: a short hold that blends
  one clip's last frame into the next clip's first frame. Its words ride along on the flight.

  Hotspots (spots) are rings on things in a stop's picture that open a project. x and y are
  shares of the picture's width and height, read off the frame the hold shows.

  A stop's motion makes one thing in its picture move while the film rests there. Its map
  comes from scripts/film-motion.py, which reads the regions in scripts/film-motion.json.
  Water ripples, traffic and the haze slide along, thin clouds drift sideways as one sheet
  (jitter 0, no billow), and the production line runs its cartons toward the viewer
  (Conveyor). A billowing warp wobbled on steam, fog and big clouds, so those play a loop.

  A stop's loop is a cinemagraph: a short generated clip of its picture with the camera
  locked, of which only the moving part shows, through a mask (scripts/film-loop.py and
  scripts/film-loops.json, played by components/film/FilmLoop.tsx).
*/

import type { Conveyor, Motion } from "@/components/film/movingStill";

/**
 * The production line's cartons and belt, shared by the line and its model, which line up
 * pixel for pixel. The vanishing point and spacings were measured from the line's still
 * (scripts/film-motion.json, stops 3 and 4).
 */
const CONVEYOR: Conveyor = { vanish: [0.10348, 0.3855], spacing: [0.6, 0.75], period: 6, crossfade: 0.2, slats: 4 };

export type Stop = {
  /** The stop's own frame, used by the still fallback and reduced motion. */
  still: string;
  place: string;
  /** The stop's name on the side map, a word or two. */
  short: string;
  /** The caption. A pass stop has none. */
  text?: string;
  /** The project this stop opens, as the caption's button. */
  link?: { href: string; label: string };
  /** Up to three hotspots on things in the picture, each opening a project. */
  spots?: Spot[];
  /** Flown through without a rest or a push-in; its words show during the flight. */
  pass?: boolean;
  /** What moves in the picture while the film rests here (components/film/movingStill.ts). */
  motion?: Motion;
  /** A cinemagraph loop played over the picture while the film rests here. */
  loop?: Loop;
};

export type Loop = {
  /** Base path of <src>-hd.mp4, <src>-m.mp4 (half size) and <src>-mask.png. */
  src: string;
  /** Where the loop sits in the picture, as shares of its width and height: left, top, width, height. */
  box: [number, number, number, number];
  /** The picture the loop lines up with, and its width over its height. */
  frame: string;
  aspect: number;
  /** Playback speed, when the clip's own motion is too slow to read (default 1). */
  rate?: number;
};

export type Spot = {
  /** Where the thing is, as shares of the picture's width and height. */
  x: number;
  y: number;
  label: string;
  href: string;
};

export type Veil = "cloud" | "steam" | "fog" | "dark";

export type Hop = {
  from: number;
  to: number;
  /** "video" scrubs the clip, "wipe" reveals the next frame from the left, "fade" cross-fades. */
  kind: "video" | "wipe" | "fade";
  /** Base name of the clip in public/film/clips (from scripts/film-encode.sh). */
  clip?: string;
  /** Colour the still fade passes through. Not used while a clip plays. */
  veil?: Veil;
  /** Scroll length in viewport heights, for a clip much longer than the usual 8 seconds. */
  scroll?: number;
};

export const STOPS: Stop[] = [
  {
    still: "/film/00-orbit-live.webp",
    link: { href: "/projects/cubesat", label: "Open the CubeSat project" },
    place: "Low Earth orbit",
    short: "Orbit",
    text: "Hi, I’m Josh. I’m an AI engineer, and I’ve built things in a lot of places. Scroll and I’ll take you to them.",
  },
  {
    still: "/film/02-rockies.webp",
    loop: {
      src: "/film/loops/02-rockies",
      box: [0, 0.229779, 1, 0.301471],
      frame: "/film/clips/orbit-rockies-last.webp",
      aspect: 1920 / 1088,
    },
    // The sun glitters on the lake (scripts/film-motion.json); the clouds are the loop.
    motion: { map: "/film/motion/02-rockies.png", ripple: 0.003, twinkle: 0.3, horizon: 0.26 },
    link: { href: "/projects/ai-education-assistant", label: "Open the education assistant project" },
    spots: [
      { x: 0.6, y: 0.27, label: "AI tutor, 2019", href: "/projects/ai-education-assistant" },
      // The river's braids where they run into the lake: above the caption on a desktop, and
      // inside a phone's crop with room for its label on the left of the map.
      { x: 0.53, y: 0.44, label: "AI news artist", href: "/projects/adam" },
    ],
    place: "Alberta, Canada",
    short: "Alberta",
    text: "In 2019, three years before ChatGPT, I built an AI tutor for Athabasca University. It wrote quiz questions from course material and answered students\u2019 questions.",
  },
  {
    still: "/film/03-plant.webp",
    loop: {
      src: "/film/loops/03-plant",
      box: [0.24375, 0, 0.75625, 0.430147],
      frame: "/film/clips/plant-line-first.webp",
      aspect: 1920 / 1088,
    },
    link: { href: "/projects/hydrogen-plant", label: "Open the hydrogen plant project" },
    spots: [{ x: 0.458, y: 0.25, label: "Clean hydrogen plant", href: "/projects/hydrogen-plant" }],
    place: "Hydrogen plant, Alberta",
    short: "Hydrogen plant",
    text: "After school I moved to Alberta as an engineering consultant. The design sessions I led on a clean hydrogen plant cut more than $300M from its budget.",
  },
  {
    still: "/film/04-line.webp",
    // The cartons and the belt run toward the viewer, one carton per cycle.
    motion: { map: "/film/motion/04-line.png", conveyor: CONVEYOR },
    link: { href: "/projects/production-lines", label: "Open the production lines project" },
    spots: [{ x: 0.46, y: 0.15, label: "Two production lines", href: "/projects/production-lines" }],
    place: "Production lines, Texas and California",
    short: "Production lines",
    text: "On two production lines we cut downtime 35% in 8 weeks.",
  },
  {
    still: "/film/05-twin.webp",
    // The same line as its model, frame for frame, with its lit cartons holding their colour.
    motion: { map: "/film/motion/05-twin.png", conveyor: CONVEYOR },
    link: { href: "/projects/disco", label: "Open the Disco project" },
    spots: [
      { x: 0.457, y: 0.14, label: "Disco", href: "/projects/disco" },
      { x: 0.43, y: 0.31, label: "McCarthy\u2019s", href: "/projects/mccarthys" },
    ],
    place: "The same line, as software",
    short: "GTM engineering",
    text: "Then I moved to software as a GTM engineer and treated sales funnels like this line. At Disco, AI found the bottleneck and enterprise leads doubled in under two months.",
  },
  {
    still: "/film/06-sf.webp",
    loop: {
      src: "/film/loops/06-sf",
      box: [0, 0.389706, 1, 0.610294],
      frame: "/film/clips/twin-sf-last.webp",
      aspect: 1920 / 1088,
    },
    link: { href: "/projects/alltus", label: "Open the Alltus project" },
    spots: [{ x: 0.612, y: 0.35, label: "Alltus", href: "/projects/alltus" }],
    place: "San Francisco Bay",
    short: "San Francisco",
    text: "Now I work at Alltus, which makes AI for local government.",
  },
  {
    still: "/film/07-towns.webp",
    // The moonlit river shimmers and the clouds drift. Nothing on the ground moves.
    motion: { map: "/film/motion/07-towns.png", ripple: 0.0035, twinkle: 0.32, horizon: 0.335, flow: 0.012, period: 12, jitter: 0 },
    link: { href: "/projects/alltus", label: "Open the Alltus project" },
    spots: [
      { x: 0.868, y: 0.665, label: "Alltus", href: "/projects/alltus" },
      { x: 0.597, y: 0.582, label: "Crimsonlead", href: "/projects/crimsonlead" },
    ],
    place: "Counties across the U.S.",
    short: "Counties",
    text: "Our agents answer phone lines that take more than 100,000 calls a year, and one deployment helped run elections in North Carolina.",
  },
  {
    still: "/film/08-nyc.webp",
    // Traffic slides along the avenue; the haze around the Chrysler Building drifts slowly.
    motion: { map: "/film/motion/08-nyc.png", flow: 0.04, period: 1.6 },
    link: { href: "/projects", label: "See all my projects" },
    spots: [
      { x: 0.57, y: 0.205, label: "Bottleneck Radar", href: "/projects/bottleneck-radar" },
      { x: 0.414, y: 0.4, label: "Insider Signal", href: "/projects/insider-signal" },
      { x: 0.5, y: 0.6, label: "HALATION", href: "/projects/halation" },
    ],
    place: "New York, at night",
    short: "New York",
    text: "Nights are for my own projects: products, research, games and art.",
  },
  {
    still: "/film/09-doha.webp",
    // The water ripples and the clouds drift slowly.
    motion: { map: "/film/motion/09-doha.png", ripple: 0.01, twinkle: 0.15, horizon: 0.535, flow: 0.01, period: 12, jitter: 0 },
    link: { href: "/about", label: "More about me" },
    spots: [
      { x: 0.54, y: 0.37, label: "Game of Society", href: "/projects/game-of-society" },
      { x: 0.4, y: 0.46, label: "Forty Love", href: "/projects/forty-love" },
    ],
    place: "Doha, November 2026",
    short: "Doha",
    text: "I’m writing this from Doha, where this month I built a society simulator and a site for a private tennis club. I’m based in Toronto and usually somewhere else.",
  },
];

/** One hop per pair of neighbouring stops, in order. */
export const HOPS: Hop[] = [
  { from: 0, to: 1, kind: "video", clip: "orbit-rockies" },
  { from: 1, to: 2, kind: "video", clip: "rockies-plant" },
  // A 13 second flight from Alberta to Texas, so it gets more scroll than an 8 second hop.
  { from: 2, to: 3, kind: "video", clip: "plant-line", veil: "steam", scroll: 260 },
  { from: 3, to: 4, kind: "wipe" }, // the real line turns into its model; stays a wipe
  { from: 4, to: 5, kind: "video", clip: "twin-sf", veil: "fog" },
  { from: 5, to: 6, kind: "video", clip: "sf-towns" },
  { from: 6, to: 7, kind: "video", clip: "towns-nyc" },
  { from: 7, to: 8, kind: "video", clip: "nyc-doha", veil: "dark" },
];

export const VEILS: Record<Veil, string> = {
  cloud: "#f4f6f8",
  steam: "#ffffff",
  fog: "#8b98a8",
  dark: "#05070b",
};

/**
 * Scroll distance of each part, in viewport heights. These set how far the scroll moves the
 * film. How fast a flight plays is set by the playhead in components/FilmScroll.tsx.
 */
export const SCROLL = {
  /** The opening hold on Earth, shorter so the first scroll starts moving. */
  firstHold: 40,
  hold: 70,
  /** A pass stop's hold: just long enough to blend one clip into the next. */
  pass: 20,
  video: 170,
  fade: 100,
  wipe: 110,
};

/** Clip files: hd (1920 wide), d (1280), m (854), and the first and last frames as stills. */
export type ClipPart = "hd.mp4" | "d.mp4" | "m.mp4" | "first.webp" | "last.webp";

export const clipFile = (clip: string, part: ClipPart) => `/film/clips/${clip}-${part}`;

/** The loop for a project page's hero frame, when the frame is the one a loop lines up with. */
export function loopForFrame(src: string): Loop | undefined {
  return STOPS.find((s) => s.loop?.frame === src)?.loop;
}

/**
 * The motion for a project page's hero frame: a stop's own still, or the frame a stop rests
 * on. Each has its own map, keyed on its own pixels.
 */
export function motionForFrame(src: string): Motion | undefined {
  for (let k = 1; k < STOPS.length; k++) {
    const s = STOPS[k];
    if (!s.motion) continue;
    const hop = HOPS.find((h) => h.from === k - 1 && h.to === k);
    const arrive = hop?.kind === "video" && hop.clip ? clipFile(hop.clip, "last.webp") : s.still;
    if (src === arrive) return s.motion;
    if (src === s.still) return { ...s.motion, map: s.motion.map.replace(/\.png$/, "-still.png") };
  }
  return undefined;
}
