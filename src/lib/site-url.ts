import "server-only";

function readSiteOrigin() {
  const configured = process.env.ASEBE_SITE_URL;
  if (!configured) return undefined;

  try {
    const url = new URL(configured);
    if (
      url.protocol === "https:" && !url.username && !url.password &&
      url.pathname === "/" && !url.search && !url.hash &&
      url.hostname !== "localhost" && !url.hostname.endsWith(".localhost")
    ) return url.origin;
  } catch {
    // Invalid configuration leaves the preview non-indexable.
  }
}

export const siteOrigin = readSiteOrigin();

export function publicUrl(path: string) {
  return siteOrigin ? new URL(path, siteOrigin).href : undefined;
}
