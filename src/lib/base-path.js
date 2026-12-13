// GitHub Pages serves a project site from a sub-folder: https://<user>.github.io/<repo>/
// The deploy workflow sets NEXT_PUBLIC_BASE_PATH=/<repo>; locally it is empty, so the
// site still runs at http://localhost:3000/.
// next/link and Next's own files add the base path automatically. Plain strings
// (image URLs, form actions) do not, so wrap them with withBase().
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function withBase(path) {
  return `${BASE_PATH}${path}`;
}
