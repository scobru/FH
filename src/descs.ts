// Descriptions for sites saved without one. The old public app directory left some in the node's store
// ("dir-cache"); they are still read so tiles that relied on them keep their text, but never refreshed.
export interface DirDescs {
  byKey: Record<string, string>;
  byName: Record<string, string>;
}

export const KNOWN_APP_DESCS: Record<string, string> = {
  "fishermans horizon": "Your Freenet, in one place.",
  "fisherman's horizon": "Your Freenet, in one place.",
};

/** A site's own description, else the cached one (by key, then name), else a known app's. */
export function resolveDesc(
  site: { key?: string; name?: string; desc?: string },
  descs?: DirDescs | null
): string {
  if (site.desc?.trim()) return site.desc.trim();
  if (descs) {
    if (site.key && descs.byKey[site.key]) return descs.byKey[site.key];
    const norm = site.name?.trim().toLowerCase();
    if (norm && descs.byName[norm]) return descs.byName[norm];
  }
  const norm = site.name?.trim().toLowerCase();
  if (norm && KNOWN_APP_DESCS[norm]) return KNOWN_APP_DESCS[norm];
  return "";
}
