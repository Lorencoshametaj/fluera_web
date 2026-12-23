/**
 * The hops of drawing 4 of «The method»: one hop for each wait between two
 * reviews. Used twice, by the page as it is served and by its script, so that
 * the still figure and the one you play with are drawn the same way.
 *
 * The days come from `./reviews.json` (the app's own scheduler). Only the
 * WIDTH is ours: the square root, or a wait of one day could not be seen next
 * to one of four months. The number of days is written under every hop.
 */
export type Waits = Record<string, number>;

/** The story of the drawing: it had stayed twice, then it had not. */
export const DRAWN = "SSN";

const size = (days: number) => Math.sqrt(days) + 1;

/** The waits of a story: "" is a note written today, then one letter for each
 *  review, S when it had stayed, N when it had not (or only partly). */
export function waitsOf(waits: Waits, story: string): number[] {
  return Array.from({ length: story.length + 1 }, (_, i) => {
    const days = waits[story.slice(0, i)];
    if (days === undefined) throw new Error(`method: no wait for «${story.slice(0, i)}» in reviews.json`);
    return days;
  });
}

/** Width of each hop, in % of the line. The story the drawing tells fills the
 *  line; a longer one shrinks to fit. */
export function hopWidths(waits: Waits, days: number[]): number[] {
  const sum = (list: number[]) => list.reduce((total, d) => total + size(d), 0);
  const line = Math.max(sum(waitsOf(waits, DRAWN)), sum(days));
  return days.map((d) => (size(d) / line) * 100);
}
