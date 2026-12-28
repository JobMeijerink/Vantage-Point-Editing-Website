/**
 * VPE Animation Library — content for the hidden /animation-library page.
 *
 * `video` is the small silent clip that plays on the style card, `thumbnail` the image shown before it loads.
 */

export interface AnimationStyle {
  id: string;
  name: string;
  category: "Documentary" | "Explainer" | "Brand" | "Text & UI";
  tip: string;
  video?: string;
  thumbnail?: string;
}

export const ANIMATION_STYLES: AnimationStyle[] = [
  {
    id: "vox-documentary",
    name: "Vox Documentary",
    category: "Documentary",
    tip: "Keep one accent colour only. The calm, newsprint look is what makes it read as documentary.",
    thumbnail: "/animation-library/cover-vox-documentary.webp",
    video: "/animation-library/s001.mp4",
  },
  {
    id: "diagram-explainer",
    name: "Diagram Explainers",
    category: "Explainer",
    tip: "Animate in reading order. One new idea per beat of the voiceover.",
    thumbnail: "/animation-library/cover-diagram-explainer.webp",
    video: "/animation-library/s011.mp4",
  },
  {
    id: "apple-style",
    name: "Apple Style",
    category: "Brand",
    tip: "Less is more: slow motion, lots of black space, and a headline of three words at most.",
    thumbnail: "/animation-library/cover-apple-style.webp",
    video: "/animation-library/s021.mp4",
  },
  {
    id: "3d-documentary",
    name: "3D Documentary",
    category: "Documentary",
    tip: "Great for history, how-it-works and 'inside the factory' stories.",
    thumbnail: "/animation-library/cover-3d-documentary.webp",
    video: "/animation-library/s031.mp4",
  },
  {
    id: "maps",
    name: "Maps",
    category: "Explainer",
    tip: "Match the route to the voiceover so the line arrives exactly when the place is named.",
    thumbnail: "/animation-library/cover-maps.webp",
    video: "/animation-library/s041.mp4",
  },
  {
    id: "2d-storytelling",
    name: "2D Storytelling",
    category: "Explainer",
    tip: "Reuse the same character design across scenes so the story feels connected.",
    thumbnail: "/animation-library/cover-2d-storytelling.webp",
    video: "/animation-library/s051.mp4",
  },
  {
    id: "premium-saas",
    name: "Premium SaaS",
    category: "Text & UI",
    tip: "Use real-looking data in the UI. Fake lorem ipsum kills the premium feel.",
    thumbnail: "/animation-library/cover-premium-saas.webp",
    video: "/animation-library/s061.mp4",
  },
  {
    id: "luxury-business",
    name: "Luxury Business Edit",
    category: "Brand",
    tip: "Cut on the beat of the music. Fast in, then hold for the headline.",
    thumbnail: "/animation-library/cover-luxury-business.webp",
    video: "/animation-library/s071.mp4",
  },
  {
    id: "kinetic-text",
    name: "Kinetic Text",
    category: "Text & UI",
    tip: "Keep each line to four words or fewer.",
    thumbnail: "/animation-library/cover-kinetic-text.webp",
    video: "/animation-library/s081.mp4",
  },
  {
    id: "widgets-popups",
    name: "Widgets & Pop-Ups",
    category: "Text & UI",
    tip: "Place widgets inside the safe zone and next to the speaker, never over their face.",
    thumbnail: "/animation-library/cover-widgets-popups.webp",
    video: "/animation-library/s091.mp4",
  },
];

/** Direct link for students who already have a Higgsfield account. */
export const HIGGSFIELD_URL = "https://higgsfield.ai/nano-banana/3";

/**
 * Affiliate link for new accounts. Keep it exactly as shown in the affiliate dashboard:
 * Higgsfield only pays for the homepage link, not for links to a specific page.
 */
export const HIGGSFIELD_AFFILIATE_URL = "https://higgsfield.ai?fpr=vpe-7205e5";

export const CATEGORIES = ["All", "Documentary", "Explainer", "Brand", "Text & UI"] as const;
