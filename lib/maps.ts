/**
 * A Google Maps place's cid, from what an editor pastes: the cid itself, a link with `cid=`, or the long place link from
 * the address bar, whose data holds the place's feature id `0x…:0x…` (the cid is its second half, in hex).
 */
export function mapsCid(input: string | undefined): string | undefined {
  const v = input?.trim();
  if (!v) return undefined;
  if (/^\d{5,20}$/.test(v)) return v;
  const cid = v.match(/[?&]cid=(\d{5,20})/);
  if (cid) return cid[1];
  const ftid = decodeURIComponent(v).match(/!1s0x[0-9a-f]+:0x([0-9a-f]{1,16})/i);
  return ftid ? BigInt(`0x${ftid[1]}`).toString() : undefined;
}
