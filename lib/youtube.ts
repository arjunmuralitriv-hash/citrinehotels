/**
 * A YouTube video's id from what an editor pastes: the id itself, or any YouTube link (watch?v=, youtu.be/, /shorts/,
 * /embed/, /live/), so editors never have to find the id (user, 2026-12-08).
 */
export function youtubeId(input: string | undefined): string | undefined {
  const v = input?.trim();
  if (!v) return undefined;
  if (/^[\w-]{11}$/.test(v)) return v;
  return v.match(/(?:[?&]v=|youtu\.be\/|\/(?:shorts|embed|live|v)\/)([\w-]{11})/)?.[1];
}
