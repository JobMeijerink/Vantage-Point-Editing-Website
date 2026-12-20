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
  category: "Transition" | "Product" | "Stylised" | "Camera";
  tool: string;
  imagePrompt: string;
  motionPrompt: string;
  tip: string;
  video?: string;
  thumbnail?: string;
}

export const ANIMATION_STYLES: AnimationStyle[] = [
  {
    id: "morph",
    name: "Object Morph",
    category: "Transition",
    tool: "Kling (start + end frame)",
    imagePrompt:
      "Clean studio product shot of [SUBJECT] centred on a seamless pastel backdrop, soft key light from the left, gentle shadow, 9:16, photorealistic",
    motionPrompt:
      "[SUBJECT] smoothly melts and reshapes into the object in the end frame, fluid continuous transformation, no cuts, camera locked, soft studio lighting stays constant",
    tip: "Generate the end frame with the same backdrop and lighting, or the morph will flicker.",
  },
  {
    id: "liquid",
    name: "Liquid Splash Reveal",
    category: "Product",
    tool: "Kling / Veo",
    imagePrompt:
      "[SUBJECT] floating mid-air above a glossy surface, dark gradient background, rim light, droplets frozen around it, high-speed photography look, 9:16",
    motionPrompt:
      "A wave of colourful liquid crashes in from the bottom of the frame and wraps around [SUBJECT], splash slows to slow motion, then falls away to reveal the product clean and shining",
    tip: "Match the liquid colour to the brand colour of the client.",
  },
  {
    id: "exploded",
    name: "Exploded View",
    category: "Product",
    tool: "Kling / Seedance",
    imagePrompt:
      "Technical hero shot of [SUBJECT] on a dark background, crisp reflections, centred, ultra detailed, 9:16",
    motionPrompt:
      "[SUBJECT] separates into its individual parts which float outward in slow motion and hover in place, then snap back together into the complete product, camera slowly orbits",
    tip: "Works best on products with clear parts: bottles, electronics, shoes.",
  },
  {
    id: "infinite-zoom",
    name: "Infinite Zoom",
    category: "Camera",
    tool: "Kling / Higgsfield",
    imagePrompt:
      "Wide shot of a person holding [SUBJECT] in a bright city street, shallow depth of field, natural daylight, 9:16",
    motionPrompt:
      "Continuous fast push-in toward [SUBJECT], the camera flies into the product and through its surface into a new world inside, seamless single shot, motion blur on the edges",
    tip: "Chain two clips: use the last frame of clip one as the start frame of clip two.",
  },
  {
    id: "earth-zoom",
    name: "Earth Zoom-Out",
    category: "Camera",
    tool: "Kling / Veo",
    imagePrompt:
      "Top-down close-up of [SUBJECT] on a café table, morning light, realistic, 9:16",
    motionPrompt:
      "Camera rises straight up from [SUBJECT], pulling back through the rooftops, the city, the clouds, until the whole Earth is visible from space, one continuous smooth shot",
    tip: "Great as a hook — the first second must already be moving.",
  },
  {
    id: "toy-diorama",
    name: "Toy Diorama",
    category: "Stylised",
    tool: "Nano Banana (image) + Kling",
    imagePrompt:
      "[SUBJECT] as a miniature collectible toy inside a tiny handcrafted diorama, tilt-shift look, soft warm light, plastic and felt textures, 9:16",
    motionPrompt:
      "Tiny figures in the diorama come to life and move around [SUBJECT], gentle camera slide from left to right, miniature tilt-shift depth of field",
    tip: "Ask for 'tilt-shift' and 'miniature' to keep the toy scale believable.",
  },
  {
    id: "paper-cut",
    name: "Paper Cut-Out",
    category: "Stylised",
    tool: "Nano Banana (image) + Kling",
    imagePrompt:
      "[SUBJECT] made from layered coloured paper cut-outs, handcrafted paper scene with depth, soft shadows between layers, 9:16",
    motionPrompt:
      "Paper layers slide and pop up one by one around [SUBJECT] like a pop-up book, stop-motion feel at 12 fps, slight paper wobble",
    tip: "Add '12 fps stop-motion' — smooth motion breaks the handmade feel.",
  },
  {
    id: "clay",
    name: "Claymation",
    category: "Stylised",
    tool: "Nano Banana (image) + Kling",
    imagePrompt:
      "[SUBJECT] sculpted from soft plasticine clay with visible fingerprints, colourful clay set, studio lighting, 9:16",
    motionPrompt:
      "[SUBJECT] squishes, stretches and bounces playfully, clay stop-motion animation, slightly jerky frame timing, background stays still",
    tip: "Keep the motion simple: one squish or bounce per clip reads best.",
  },
  {
    id: "crash-zoom",
    name: "Hyperspeed Crash Zoom",
    category: "Transition",
    tool: "Kling / Higgsfield",
    imagePrompt:
      "Dynamic shot of [SUBJECT] on a neon-lit street at night, wet reflections, cinematic, 9:16",
    motionPrompt:
      "Extremely fast crash zoom toward [SUBJECT] with speed lines and motion blur, then a hard stop with a small camera shake, energetic",
    tip: "Cut on the hard stop — it makes a perfect beat-synced transition.",
  },
  {
    id: "orbit",
    name: "Levitating 360 Orbit",
    category: "Product",
    tool: "Kling / Seedance",
    imagePrompt:
      "[SUBJECT] levitating above a reflective pedestal, minimal dark studio, soft gradient glow behind it, 9:16, photorealistic",
    motionPrompt:
      "[SUBJECT] floats and slowly rotates while the camera orbits 360 degrees around it, light sweeps across its surface, smooth and premium",
    tip: "Loop it: trim so the last frame matches the first.",
  },
];

/**
 * Where "Edit in Nano Banana 3" sends students.
 * To earn commission, swap in your own Higgsfield affiliate link
 * (e.g. "https://higgsfield.ai/nano-banana/3?fpr=YOUR-CODE") and set IS_AFFILIATE to true.
 */
export const HIGGSFIELD_URL = "https://higgsfield.ai/nano-banana/3";
export const IS_AFFILIATE = false;

export const CATEGORIES = ["All", "Transition", "Product", "Camera", "Stylised"] as const;
