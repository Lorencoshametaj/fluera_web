/**
 * The demo clips of the home: recorded with the real app (2026-10-30 →
 * 2026-11-29) and placed in the Claude Design canvas BgPd9avJYVjPSMtUpB7h65,
 * v41. Same files, byte for byte (sha256 checked on 2026-11-29), served from
 * `public/video/home/`.
 *
 * `t` is the second the clip opens on (`#t=` fragment): the first frames of
 * several clips are an empty canvas, and a blank device reads as broken.
 */
export type Device = "tablet" | "laptop" | "phone" | "bare";

export const CLIPS = {
  // 2026-12-04, the first screen: one course with every way of taking notes
  // in it, the browser beside the notes, then the video lecture going on over
  // the canvas and its minute put in the notes. See SCENE below.
  fullCanvas: { file: "full-canvas.mp4", t: 0.5, device: "tablet" },
  opening: { file: "opening.mp4", t: 14.4, device: "tablet" },
  pen: { file: "pen.mp4", t: 6, device: "tablet" },
  keyboard: { file: "keyboard.mp4", t: 15.2, device: "laptop" },
  whiteboard: { file: "whiteboard.mp4", t: 12, device: "phone" },
  slides: { file: "slides.mp4", t: 14.5, device: "laptop" },
  conceptCuts: { file: "concept-cuts.mp4", t: 3.5, device: "tablet" },
  veil: { file: "veil.mp4", t: 8.7, device: "tablet" },
  boxes: { file: "boxes.mp4", t: 10, device: "tablet" },
  rewriteCourse: { file: "rewrite-course.mp4", t: 12, device: "tablet" },
  whereWasIt: { file: "where-was-it.mp4", t: 4, device: "tablet" },
  nextDay: { file: "next-day.mp4", t: 1.5, device: "phone" },
  tutor: { file: "tutor.mp4", t: 5, device: "tablet" },
  exam: { file: "exam.mp4", t: 4, device: "tablet" },
  lasso: { file: "lasso.mp4", t: 0.8, device: "tablet" },
  pdf: { file: "pdf.mp4", t: 0.5, device: "tablet" },
  solveWithMe: { file: "solve-with-me.mp4", t: 0.5, device: "tablet" },
  formulas: { file: "formulas.mp4", t: 0.5, device: "tablet" },
  // A montage of real captures (2026-10-16) set into device frames: shown
  // without the tablet frame, and captioned as such.
  devices: { file: "devices.mp4", t: 0.3, device: "bare" },
  timelapse: { file: "timelapse.mp4", t: 0.8, device: "tablet" },
  // 2026-12-03, recorded in flutter_tester with the real oral-exam widgets of
  // main c6bed5cd5 (the AI's words are fixtures, as in `exam`; the dictation
  // arrives a whole phrase at a time, as Whisper does on the device).
  oral: { file: "oral.mp4", t: 8.3, device: "phone" },
  // 2026-12-03, the Linux app (debug build of main c6bed5cd5) on the bench,
  // English interface. `web`: en.wikipedia.org "Phagocytosis" in Stilonda
  // beside the canvas; a sentence taken with the pen's lasso flies into the
  // notes (a picture would not: on that bench it is drawn only after a
  // restart, an app defect written down, not shown). The bench draws ~2.5
  // frames a second, so the flight was recorded with the app's own
  // animations slowed 15× (timeDilation) and sped back up in the edit,
  // `rifinitura/web.py`. `videoLecture`: NASA
  // SVS "The Water Cycle" (public domain) plays in Stilonda, goes on in the
  // corner above the canvas, and its minute lands in the notes.
  web: { file: "web.mp4", t: 8.6, device: "laptop" },
  videoLecture: { file: "video-lecture.mp4", t: 13, device: "laptop" },
} as const satisfies Record<string, { file: string; t: number; device: Device }>;

export type ClipId = keyof typeof CLIPS;

/**
 * The demo video of the whole round, lecture to exam (scheda of queue 249,
 * filmed in queue 256, 2026-12-19; on the home since queue 310). Silent, 90 s,
 * texts in English. It is NOT a clip: 7.6 MB (webm) or 11.2 MB (mp4), so the
 * page must not fetch any of it, poster and subtitles included, before the
 * button is pressed (tools/check-tour-video.mjs measures it in a browser).
 * `chapters`: the second each stop of the hero's path begins at.
 */
export const TOUR = {
  mp4: "/video/home/whole-round.mp4",
  webm: "/video/home/whole-round.webm",
  poster: "/video/home/whole-round.jpg",
  subtitles: { en: "/video/home/whole-round.en.vtt", it: "/video/home/whole-round.it.vtt" },
  seconds: 90,
  chapters: [0, 30, 48],
} as const;

/**
 * Still photos of the real app, for steps whose clip is not recorded yet
 * (Lorenco, 2026-11-30: "a static image for now, the animations later").
 * `transcript`: the Linux app on the bench of 2026-11-29 with a real
 * transcript open in the reader (`~/.cache/fluera_tools/sbobina/…/s17_editor.png`).
 */
export const STILLS = {
  transcript: { file: "transcript.webp", width: 720, height: 450, device: "laptop" },
} as const satisfies Record<string, { file: string; width: number; height: number; device: Device }>;

export type StillId = keyof typeof STILLS;

/** What the page writes a handwritten note about, in the full canvas of the
 *  first screen: each kind of note, the browser beside the notes, the video
 *  lecture going on over the canvas. */
export type SceneSpotId =
  | "pen" | "keyboard" | "whiteboard" | "slides" | "web" | "transcript"
  | "browser" | "miniVideo" | "videoMinute";

/**
 * Where the page writes its note about each spot of `fullCanvas`, in percent
 * of the 16:10 frame (`x`, `y` = top left of the note; `point` = which way its
 * arrow points to reach the spot), and the seconds of the clip in which it is
 * shown (`from`–`to`). The camera does not move while a note is on, so a note
 * never points at something that has moved: the browser's note only while the
 * browser is open, the small window's only while the video plays over the
 * canvas.
 */
export interface SceneWindow {
  from: number;
  to: number;
  x: number;
  y: number;
  point: "up" | "left";
}

/** The clip has two cameras (the split, then the full canvas): the same
 *  thing sits in two places, so each note has one window per still camera. */
export type SceneSpot = SceneWindow[];

// Measured on the frames of the final clip (montage of 2026-12-04, scena.json):
// the split's camera 0–4.4 s and again 14.15–14.64 s (the loop closes on the
// poster), the full canvas 5.2–13.4 s; the minute's card lands at 10.1 s.
export const SCENE: Record<SceneSpotId, SceneSpot> = {
  pen: [{ from: 0, to: 4.4, x: 15, y: 16.6, point: "left" }, { from: 5.2, to: 13.4, x: 26, y: 13.8, point: "left" }, { from: 14.15, to: 14.64, x: 15, y: 16.6, point: "left" }],
  keyboard: [{ from: 0, to: 4.4, x: 8.8, y: 42.4, point: "up" }, { from: 5.2, to: 13.4, x: 30.3, y: 27.9, point: "left" }, { from: 14.15, to: 14.64, x: 8.8, y: 42.4, point: "up" }],
  transcript: [{ from: 0, to: 4.4, x: 23.1, y: 65, point: "left" }, { from: 5.2, to: 13.4, x: 33.6, y: 66, point: "left" }, { from: 14.15, to: 14.64, x: 23.1, y: 65, point: "left" }],
  whiteboard: [{ from: 0, to: 4.4, x: 29.5, y: 32.2, point: "up" }, { from: 5.2, to: 13.4, x: 50.8, y: 28.5, point: "up" }, { from: 14.15, to: 14.64, x: 29.5, y: 32.2, point: "up" }],
  slides: [{ from: 0, to: 4.4, x: 29.7, y: 54.5, point: "up" }, { from: 5.2, to: 13.4, x: 52.2, y: 35.6, point: "left" }, { from: 14.15, to: 14.64, x: 29.7, y: 54.5, point: "up" }],
  web: [{ from: 5.2, to: 13.4, x: 43.8, y: 76.5, point: "left" }],
  browser: [{ from: 0, to: 4.4, x: 54.7, y: 25, point: "up" }, { from: 14.15, to: 14.64, x: 54.7, y: 25, point: "up" }],
  miniVideo: [{ from: 5.2, to: 13.4, x: 70.6, y: 45, point: "up" }],
  videoMinute: [{ from: 10.3, to: 13.4, x: 39.1, y: 58.8, point: "up" }],
};

export function clipSrc(id: ClipId): string {
  const clip = CLIPS[id];
  return `/video/home/${clip.file}#t=${clip.t}`;
}
