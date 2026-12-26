export interface Builder {
  slug: string;
  label: string;
  /** Page title + accessible name of the embedded builder. */
  title: string;
  tagline: string;
  description: string;
  image: string;
  /** Hosted 3D builder, embedded as an iframe. */
  embedUrl: string;
}

export const BUILDERS: Builder[] = [
  {
    slug: "engagement-rings",
    label: "Engagement Ring",
    title: "Design Your Own Engagement Ring in 3D",
    tagline: "One diamond, one setting, entirely your choice.",
    description: "Design your own engagement ring in 3D and see it come together as you build.",
    image: "/images/build-ring.webp",
    embedUrl: "https://ring-builder.boytecht.workers.dev/shop/forever-jewels/rings",
  },
  {
    slug: "earrings",
    label: "Studs",
    title: "Design Your Own Diamond Stud Earrings in 3D",
    tagline: "Diamond studs, matched and set your way.",
    description: "Design your own diamond stud earrings in 3D and see the pair come together as you build.",
    image: "/images/build-studs.webp",
    embedUrl: "https://ring-builder.boytecht.workers.dev/shop/forever-jewels/earrings",
  },
];

export const BUILD_STEPS = [
  { title: "Choose Your Design", text: "Start from an engagement ring or a pair of studs." },
  { title: "Choose Your Diamond", text: "Pick the diamond that suits your piece." },
  { title: "Yours In 3–4 Weeks", text: "Cast and hand-finished for you." },
];
