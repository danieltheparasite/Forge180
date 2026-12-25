/** One place for the things a fork usually wants to change. */
export const SITE = {
  name: "Forge180",
  tagline: "A better engineer in 180 days.",
  /** Set NEXT_PUBLIC_REPO_URL in .env.local when you fork. */
  repo: process.env.NEXT_PUBLIC_REPO_URL || "https://github.com/danieltheparasite/forge180",
  license: "MIT",
};
