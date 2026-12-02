/**
 * Path prefix the site is served under.
 * GitHub Pages serves it at /teeloffel-galley (set by the deploy workflow);
 * locally or on a custom domain it is empty.
 */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => `${BASE}${path}`;
