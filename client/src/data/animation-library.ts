/**
 * VPE Animation Library — content for the hidden /animation-library page.
 *
 * To add your own result for a style:
 *   1. Put the files in client/public/animation-library/ (e.g. morph.mp4, morph.jpg)
 *   2. Fill in `video` and `thumbnail` below with "/animation-library/morph.mp4" etc.
 * Styles without a video show a "Result coming soon" placeholder.
 *
 * [SUBJECT] in a prompt is replaced with whatever the student types in the
 * "Your subject" box on the page.
 */

export interface AnimationStyle {
  id: string;
  name: string;
  category: "Documentary" | "Explainer" | "Brand" | "Text & UI";
  tool: string;
  imagePrompt: string;
  motionPrompt: string;
  tip: string;
  video?: string;
  thumbnail?: string;
}

export const ANIMATION_STYLES: AnimationStyle[] = [
  {
    id: "vox-documentary",
    name: "Vox Documentary",
    category: "Documentary",
    tool: "Nano Banana 3 + Kling",
    imagePrompt:
      "Collage-style documentary frame about [SUBJECT]: torn paper textures, black-and-white archival photo cut-outs, a bold yellow highlight marker stroke, film grain, off-white paper background, 16:9",
    motionPrompt:
      "Paper cut-outs slide in one by one with a slight overshoot, the yellow highlight draws on across the key element, a slow push-in on the whole collage, subtle grain flicker, documentary pacing",
    tip: "Keep one accent colour only. The calm, newsprint look is what makes it read as documentary.",
    thumbnail: "/animation-library/cover-vox-documentary.webp"
  },
  {
    id: "diagram-explainer",
    name: "Diagram Explainers",
    category: "Explainer",
    tool: "Nano Banana 3 + Kling",
    imagePrompt:
      "Clean flat diagram explaining [SUBJECT]: labelled parts connected by thin arrows, simple line icons, white background, two brand colours, generous spacing, 16:9 infographic style",
    motionPrompt:
      "Arrows draw on from left to right, each label pops in after its arrow arrives, icons scale up softly from 90% to 100%, camera stays locked, smooth easing",
    tip: "Animate in reading order. One new idea per beat of the voiceover.",
    thumbnail: "/animation-library/cover-diagram-explainer.webp"
  },
  {
    id: "apple-style",
    name: "Apple Style",
    category: "Brand",
    tool: "Nano Banana 3 + Kling",
    imagePrompt:
      "Minimal premium hero shot of [SUBJECT] on a pure black background, single soft rim light, glossy reflections, large empty space for a short headline, 16:9",
    motionPrompt:
      "Very slow rotation of [SUBJECT] while a soft light sweep glides across its surface, gentle dolly-in, everything else perfectly still, elegant and quiet",
    tip: "Less is more: slow motion, lots of black space, and a headline of three words at most.",
    thumbnail: "/animation-library/cover-apple-style.webp"
  },
  {
    id: "3d-documentary",
    name: "3D Documentary",
    category: "Documentary",
    tool: "Nano Banana 3 + Kling",
    imagePrompt:
      "Photoreal 3D render of [SUBJECT] as a museum-style scale model on a dark plinth, dramatic volumetric light, floating annotation lines pointing to key details, cinematic, 16:9",
    motionPrompt:
      "Slow cinematic orbit around the model, annotation lines extend and labels fade in, dust particles drift through the light beam, shallow depth of field",
    tip: "Great for history, how-it-works and 'inside the factory' stories.",
    thumbnail: "/animation-library/cover-3d-documentary.webp"
  },
  {
    id: "maps",
    name: "Maps",
    category: "Explainer",
    tool: "Nano Banana 3 + Kling",
    imagePrompt:
      "Stylised map showing [SUBJECT], muted terrain colours, one highlighted country or city, thin dotted route line, small location pin, subtle paper texture, 16:9",
    motionPrompt:
      "Camera starts zoomed out, then flies in toward the highlighted location while the dotted route draws itself, the pin drops in with a small bounce",
    tip: "Match the route to the voiceover so the line arrives exactly when the place is named.",
    thumbnail: "/animation-library/cover-maps.webp"
  },
  {
    id: "2d-storytelling",
    name: "2D Storytelling",
    category: "Explainer",
    tool: "Nano Banana 3 + Kling",
    imagePrompt:
      "Flat 2D illustrated scene about [SUBJECT]: friendly characters, bold simple shapes, limited warm colour palette, clean outlines, storybook composition, 16:9",
    motionPrompt:
      "Characters move with simple looping actions, background layers drift slowly for parallax, small elements bob gently, playful but smooth animation",
    tip: "Reuse the same character design across scenes so the story feels connected.",
    thumbnail: "/animation-library/cover-2d-storytelling.webp"
  },
  {
    id: "premium-saas",
    name: "Premium SaaS",
    category: "Text & UI",
    tool: "Nano Banana 3 + Kling",
    imagePrompt:
      "Floating app dashboard for [SUBJECT] on a dark gradient background, glassmorphism cards, soft glow, crisp UI typography, slight 3D tilt, 16:9 product marketing style",
    motionPrompt:
      "UI cards float up and settle into place, numbers count up, a cursor glides in and clicks a button that glows, camera slowly tilts to straight-on",
    tip: "Use real-looking data in the UI. Fake lorem ipsum kills the premium feel.",
    thumbnail: "/animation-library/cover-premium-saas.webp"
  },
  {
    id: "luxury-business",
    name: "Luxury Business Edit",
    category: "Brand",
    tool: "Nano Banana 3 + Kling",
    imagePrompt:
      "High-contrast luxury lifestyle frame about [SUBJECT]: deep blacks, warm gold highlights, sharp suit or supercar details, moody cinematic lighting, bold serif headline space, 16:9",
    motionPrompt:
      "Fast punch-in on the subject, a gold light flare streaks across, motion-blur whip to a sharp hold, confident and energetic pacing",
    tip: "Cut on the beat of the music. Fast in, then hold for the headline.",
    thumbnail: "/animation-library/cover-luxury-business.webp"
  },
  {
    id: "kinetic-text",
    name: "Kinetic Text",
    category: "Text & UI",
    tool: "Nano Banana 3 (frame) + Premiere or After Effects",
    imagePrompt:
      "Bold typographic poster with the words '[SUBJECT]' in huge heavy sans-serif letters, one word highlighted in a bright accent colour, clean dark background, 9:16",
    motionPrompt:
      "Words slam in one at a time with a quick scale-down and slight rotation, the highlighted word gets a colour flash, the whole layout shakes briefly on the final word",
    tip: "Type the exact line in [SUBJECT]. Keep each line to four words or fewer.",
    thumbnail: "/animation-library/cover-kinetic-text.webp"
  },
  {
    id: "widgets-popups",
    name: "Widgets & Pop-Ups",
    category: "Text & UI",
    tool: "Nano Banana 3 (frame) + Premiere or After Effects",
    imagePrompt:
      "Set of clean UI pop-up elements about [SUBJECT]: notification bubble, stat card with a big number, checkmark badge, rounded corners, soft shadow, transparent-looking background, 9:16",
    motionPrompt:
      "Each widget pops in with a springy bounce, the number counts up, the checkmark draws itself, widgets slide out sideways after two seconds",
    tip: "Place widgets inside the safe zone and next to the speaker, never over their face.",
    thumbnail: "/animation-library/cover-widgets-popups.webp"
  },
];

/**
 * Where "Edit in Nano Banana 3" sends students.
 * To earn commission, swap in your own Higgsfield affiliate link
 * (e.g. "https://higgsfield.ai/nano-banana/3?fpr=YOUR-CODE") and set IS_AFFILIATE to true.
 */
export const HIGGSFIELD_URL = "https://higgsfield.ai/nano-banana/3";
export const IS_AFFILIATE = false;

export const CATEGORIES = ["All", "Documentary", "Explainer", "Brand", "Text & UI"] as const;
