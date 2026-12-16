import { guides } from "./guides";

const isLocalFile = location.protocol === "file:";
export const home = isLocalFile ? "#/" : "/";
export const link = (slug: string) => home + "docs/" + slug;

export function getRoute() {
  if (isLocalFile) {
    return location.hash || home;
  }

  const maybeLegacy = guides.find(
    (guide) => location.hash === "#/docs/" + guide.slug,
  );

  if (maybeLegacy) {
    location.replace(link(maybeLegacy.slug));
  }

  return location.pathname;
}
