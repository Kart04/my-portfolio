// Prefixes a file in public/ with the site's base path, so images and
// downloads still work when the site is hosted in a subfolder
// (GitHub Pages serves it at /my-portfolio/). Next.js <Link> adds the
// base path on its own; plain src/href strings need this.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export function asset(path: string): string {
  return `${basePath}${path}`;
}
