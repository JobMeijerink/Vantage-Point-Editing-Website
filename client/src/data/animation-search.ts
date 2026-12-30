/**
 * Search for the animation library: matches a student's description to the best prompt,
 * and builds a version of that prompt around their idea. Runs in the browser, no AI calls.
 *
 * KEYWORDS: what each prompt is good for, by prompt number. Add words here to improve matching.
 */
import { ANIMATION_STYLES } from "./animation-library";
import { ANIMATION_PROMPTS, type AnimationPrompt } from "./animation-prompts";

const KEYWORDS: Record<number, string> = {
  1: "film editing editor video cut splice cinema movie reel strip scissors tape history origin invention old paper collage desk ticket",
  2: "biography person portrait life story pilot plane aviation woman dates timeline history hero founder profile famous born died",
  3: "line chart graph price prices cost compare comparison difference ticket train travel fare cheap expensive months year data statistics trend drop rise rising increase decrease versus inflation bitcoin stocks value years",
  4: "news newspaper headline article press highlight marker quote stock market finance crisis breaking announcement",
  5: "parts anatomy cut section split pieces ingredients food fish product breakdown inside components layers labelled labels works",
  6: "bar chart percentage percent share breakdown time minutes radio audio podcast split statistics data survey poll",
  7: "depth ocean sea sonar underwater measurement measure sensor science precision deep water signal technology",
  8: "pie chart budget split spending costs share festival music vinyl record money event concert percentage expenses",
  9: "two people hosts interview podcast radio duo versus rivals team archive story newspaper crime mystery characters",
  10: "work job career hours office employee people line chart decline trend years compare gender men women labour salary burnout",
  11: "camera lens photography photo glass aperture focus sensor light optics how it works inside parts exploded view engine machine device product explain diagram technical drawing labels anatomy body science",
  12: "mystery investigation evidence photos string clues expedition explorer missing lost history detective crime cold case timeline disappeared missing person true crime woman man",
  13: "journal scrapbook diary weekend holiday trip memories checklist packing list photos nature camping cabin hiking travel polaroid",
  14: "timeline milestones roadmap steps process weeks project plan stages production film phases history events schedule",
  15: "treasure map adventure explorer desert temple compass quest journal game progress archaeology ancient egypt",
  16: "animal fish species wildlife nature facts field guide habitat biology education pet dog cat bird",
  17: "workflow process flow flowchart steps diagram pipeline system editing how works explain loop method framework",
  18: "schedule calendar gantt plan project months planning tasks deadline production time management",
  19: "space astronaut moon satellite nasa planet mystery signal conspiracy investigation connections evidence board rocket mars universe",
  20: "report progress goals targets sustainability environment green trees city nonprofit impact dashboard kpi garden climate charity",
  21: "phone iphone ios app widget glass sunset sunrise sun golden hour weather time clock day evening reminder notification product launch mobile",
  22: "timer countdown focus pomodoro time minutes clock study stopwatch productivity deadline",
  23: "bundle offer pricing plan subscription product launch creators cards three features services package course products electric toothbrush showcase beauty skincare",
  24: "crypto payment transfer send money wallet bitcoin ethereum transaction button confirm price amount bank",
  25: "streak habit daily music progress bar gamification days challenge consistency tracker spotify gym workout fitness language",
  26: "app icons grid tools toolkit software suite features apps list skills students ai best top",
  27: "picker word swap menu select options change headline tagline scroll list rotating text",
  28: "carousel swipe wallpaper themes modes customise personalise cards phone settings",
  29: "gear equipment camera products search ecommerce shop collection photography tools setup items showcase",
  30: "button click cursor call to action cta dropdown menu start sign up website link subscribe",
  31: "space probe satellite planet rings stars universe nasa voyager record signal astronomy science cinematic epic reveal history machine documentary",
  32: "character select team people roles worker rescue mountain game outfit gear uniform job person snow profession",
  33: "miniature mountain climbing summit success achievement hiking celebrate winner goal victory toy adventure outdoor",
  34: "retro radio vintage tv 80s nostalgia night desk lofi music synthwave cozy room 90s",
  35: "car cars van vehicle parking rental fleet stand out unique choose yellow logistics delivery transport driving road trip",
  36: "jungle forest arcade game retro gaming abandoned nature overgrown 80s",
  37: "handheld console game gaming racing car retro product toy nintendo device gadget electronic engine machine mechanical how works",
  38: "office empty horror eerie surveillance liminal computer desk lonely backrooms creepy remote work corporate",
  39: "explorer miniature map expedition discovery colonial history telescope journey travel adventure",
  40: "tape recorder evidence true crime confession detective police interview investigation audio murder case",
  41: "map route journey travel ship boat ocean sea trade shipping canal suez africa india europe world globe distance history geography country war geopolitics military border expedition",
  42: "island iceland country outline coastline night glacier travel nordic winter cold borders",
  43: "satellite surveillance spy target location tracking drone military police camera harbour ship port",
  44: "country continent australia outline digital data points network technology population internet users",
  45: "route navigation street city map directions gps delivery taxi walk drive running distance uber bike marathon commute",
  46: "flight plane travel route map trip islands itinerary holiday hawaii destination vacation stops from to journey airline abroad",
  47: "country new zealand map relief minimal island clean title travel terrain mountains",
  48: "weather storm hurricane wind climate forecast ocean atlantic map temperature rain",
  49: "city paris europe landmark eiffel tower buildings miniature architecture travel tourism france real estate london rome new york",
  50: "country italy map gold luxury relief terrain empire roman rome history europe kingdom spain portugal ancient rome roman",
  51: "fox animal character story children kids book fairy tale winter snow forest night lantern home house cozy christmas illustration cartoon paper cut out 2d walk journey emotional",
  52: "scientist astronomer stars space biography portrait history woman moon genius astronomy planets",
  53: "pixel art story mystery detective night rain phone booth noir retro game narrator crime true crime missing",
  54: "cinema movie film night sign neon building opening theatre horror",
  55: "chapter title intro opening episode aviation flight sign series documentary vlog youtube podcast",
  56: "radio lonely man night clock war history broadcast sad waiting old 1940s podcast microphone",
  57: "tickets exchange tokens rules game trade casino how works explain value coin steps prize",
  58: "child kid boy animal elephant friendship shadow emotional dream imagination children bedtime family father son",
  59: "memory woman past family photos nostalgia emotional grief travel room gallery personal story",
  60: "racing driver athlete sport woman legend bold title magazine poster formula motorsport champion football soccer basketball",
  61: "dashboard saas software app data analytics chart graph numbers revenue sales growth finance startup website product demo button click cursor toggle ui interface launch brand",
  62: "growth followers audience views subscribers chart youtube social media increase views analytics creator sales revenue business",
  63: "community call meeting people network team users chat online group skool members friends discord zoom coaching",
  64: "workflow automation pipeline steps keyboard record export process ai audio tool podcast editing integration",
  65: "fast speed performance render faster quick multiplier 3x 10x double triple boost",
  66: "music sound library files folders audio collection assets effects storage documents archive",
  67: "search google question ask ai chatgpt typing query prompt bar find internet seo",
  68: "photos time of day sunset beach sea coast colours presets gallery filters lut photography",
  69: "destinations travel booking countries cards carousel tourism airbnb hotel norway sweden scandinavia agency list top places visit",
  70: "food grocery shop ecommerce cart product price add order delivery fruit healthy recipe supermarket buy",
  71: "watch clock time luxury gold black money wealth business entrepreneur investing success mindset quote motivation jewelry brand premium gears mechanical strategy",
  72: "phone addiction social media attention tired scrolling mental health dopamine screen time energy burnout battery focus distraction addicted addict people phones addiction tiktok instagram",
  73: "creative block stuck writer laptop procrastination motivation work ideas freelancer night editor",
  74: "strategy chess business move plan marketing leadership competition win power",
  75: "luxury minerals crystals jewellery gems collection products cards rare three premium tiers comparison supplements beauty skincare perfume jewelry watch cosmetics showcase premium product",
  76: "channels marketing video audio email content funnel youtube podcast newsletter steps repurpose",
  77: "video editing footage timeline merge inputs combine workflow sources premiere rough cut captions music",
  78: "offer steps problem solution business coaching course sales funnel framework numbered two agency client",
  79: "steps ladder progress level growth success climb stage journey beginner improvement career",
  80: "retention percentage viewers graph curve analytics statistics youtube drop engagement hook watch",
  81: "text typography words quote message slogan title motivation bold letters poster lyrics hook statement motto kinetic music beat impact",
  82: "idea sentence text line typing creative quote slogan inspiration words",
  83: "slogan tagline text brand word emphasise simple gradient motion movement sport",
  84: "architecture design angle precision geometry math drawing engineering construction measure school",
  85: "text cursor selection edit cut design figma collaboration quote editor words",
  86: "sync settings audio mixer balance button sliders text control team",
  87: "logo reveal brand animation wordmark startup name company intro identity outro",
  88: "cinematic quote landscape calm film title nature poetic text minimal travel intro",
  89: "writing typing text cursor writer script draft document email book author blog",
  90: "milestone number counter followers subscribers celebrate thousand million count customers sales reached 1000 100k",
  91: "travel trip holiday vacation suitcase luggage flight plane airport boarding pass ticket weather checklist packing list taxi widget notification popup app reminder nomad",
  92: "savings balance money card bank wallet budget travel finance credit debit income salary earn",
  93: "analytics weekly plays views chart dashboard streams statistics spotify week views days",
  94: "ai model chatgpt claude gpt prompt select tool chatbot artificial intelligence assistant compare models students tools best",
  95: "weather temperature season autumn degrees cold summer winter thermostat heat celsius",
  96: "gear equipment kit list camera microphone tripod light filmmaking products items tiles setup vlog need",
  97: "photos road trip routes travel stack polaroid landscapes scenic memories pictures drive europe old car",
  98: "toolbar tool selector editing trim scissors video app modes switch icon cut",
  99: "dark mode toggle switch day night settings sleep light evening routine",
  100: "navigation driving turn directions gps road car street arrow distance maps",
};

const STYLE_WORDS: Record<string, string> = {
  "vox-documentary": "vox documentary collage paper journalism editorial",
  "diagram-explainer": "diagram explainer explain educational infographic",
  "apple-style": "apple minimal product ui clean",
  "3d-documentary": "3d documentary cinematic realistic",
  maps: "map maps geography country location",
  "2d-storytelling": "2d storytelling story illustration cartoon drawn",
  "premium-saas": "saas software startup app interface",
  "luxury-business": "gadzhi luxury business money agency dark",
  "kinetic-text": "kinetic text typography words quote",
  "widgets-popups": "widget widgets popup pop-up overlay",
};

/** Common subjects that are not in the library themselves, mapped to words that are. */
const RELATED: [string, string][] = [
  ["pizza burger coffee tea bread cake wine beer chocolate restaurant cafe cooking meal vegetable avocado sushi", "food product grocery"],
  ["toothbrush shampoo cream lipstick makeup perfume shoes sneakers bottle watch headphones laptop gadget dropshipping merch", "product showcase"],
  ["dubai madrid lisbon porto berlin amsterdam barcelona athens istanbul bangkok bali miami", "city landmark travel"],
  ["montenegro peru brazil mexico spain portugal germany netherlands france greece croatia turkey thailand india china usa america canada argentina colombia morocco egypt", "country map travel"],
  ["horse lion shark whale elephant wolf mouse snake birds dolphin bear tiger", "animal wildlife"],
  ["football soccer basketball tennis boxing running cycling swimming nba", "sport athlete champion"],
  ["heart brain lungs sleep nutrition vitamins", "body human health"],
  ["ferrari bmw tesla porsche truck motorcycle bus train", "car vehicle"],
  ["entrepreneur freelancer client clients agency coach", "business strategy"],
  ["house apartment property rent mortgage", "real estate buildings price"],
];

const STOP = new Set(
  ("a an the i i'm im we you he she it they my our your his her their me us this that these those and or but of in on at by with for as is are was be been to " +
    "want wants need would like love please can could should make making create creating do does get some something someone where when which who what will just very really " +
    "video videos animation animations animated clip prompt style styled showing show shows about into over up out so if then than have has had there using use per one").split(" "),
);

const words = (t: string) => t.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").match(/[a-z0-9]+/g) ?? [];
const stem = (w: string) => {
  if (w.length > 5 && w.endsWith("ies")) return w.slice(0, -3) + "y";
  if (w.length > 5 && w.endsWith("ing")) w = w.slice(0, -3);
  else if (w.length > 4 && w.endsWith("ed")) w = w.slice(0, -2);
  else if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) w = w.slice(0, -1);
  return w.length > 4 && w.endsWith("e") ? w.slice(0, -1) : w;
};
const stems = (t: string) => words(t).filter((w) => !STOP.has(w)).map(stem);

export interface Match {
  styleId: string;
  index: number;
  prompt: AnimationPrompt;
}

interface Doc extends Match {
  fields: [Set<string>, number][];
}

const related = new Map(
  RELATED.flatMap(([from, to]) => from.split(" ").map((w) => [stem(w), stems(to)] as [string, string[]])),
);

let docs: Doc[] | null = null;
let rarity: Map<string, number>;

function build() {
  docs = ANIMATION_STYLES.flatMap((s) =>
    (ANIMATION_PROMPTS[s.id] ?? []).map((prompt, index) => ({
      styleId: s.id,
      index,
      prompt,
      fields: [
        [new Set(stems(KEYWORDS[prompt.n] ?? "")), 3],
        [new Set(stems(prompt.title)), 2],
        [new Set(stems(prompt.story)), 1.5],
        [new Set(stems(`${s.name} ${STYLE_WORDS[s.id] ?? ""}`)), 2],
        [new Set(stems(prompt.text)), 0.4],
      ] as [Set<string>, number][],
    })),
  );
  const seen = new Map<string, number>();
  for (const d of docs) for (const w of Array.from(new Set(d.fields.flatMap(([f]) => Array.from(f))))) seen.set(w, (seen.get(w) ?? 0) + 1);
  rarity = new Map(Array.from(seen).map(([w, n]) => [w, Math.log(1 + docs!.length / n)]));
}

/** Best prompts for a description, best first. Empty when nothing fits. */
export function findPrompts(idea: string, limit = 5): Match[] {
  if (!docs) build();
  const typed = Array.from(new Set(stems(idea)));
  const query = new Map(typed.map((w) => [w, 1]));
  for (const w of typed) for (const r of related.get(w) ?? []) if (!query.has(r)) query.set(r, 0.25);
  return docs!
    .map((d) => {
      let score = 0;
      for (const [w, strength] of Array.from(query)) {
        let best = 0;
        for (const [field, weight] of d.fields) if (field.has(w)) best = Math.max(best, weight) + 0.15 * weight;
        score += strength * best * (rarity.get(w) ?? 0);
      }
      return { d, score };
    })
    .filter((r) => r.score > 1.5)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ d: { styleId, index, prompt } }) => ({ styleId, index, prompt }));
}

/** The original prompt, rebuilt around the student's idea. */
export function adaptPrompt(prompt: AnimationPrompt, idea: string) {
  return `MY IDEA
${idea.trim()}

Make an animation about my idea, in the exact style of the reference prompt at the bottom.

KEEP FROM THE REFERENCE
The visual style, materials, textures, lighting, colour mood, camera movement, pacing and frame timing, the ${prompt.seconds}-second length, the resolution and frame rate, the quality checks and the export settings.

REPLACE WITH MY IDEA
Everything the animation is about: the subject, people, objects, places, title, on-screen text, names, numbers and labels. The reference is about this: “${prompt.story}” None of that content should be left in my version, including the title “${prompt.title}”.

HOW TO ADAPT IT
1. Give every element in the reference a counterpart from my idea that does the same job at the same moment. The main object becomes my main subject, supporting objects become details from my idea, and labels become words that fit it.
2. Keep each camera move, reveal and transition, and apply it to the new elements.
3. If my idea describes a specific action or order of events, that comes first. Adjust the timing around it.
4. Don't invent facts, figures, quotes or logos. Ask me, or use clearly marked placeholders.
5. If I attach an image of my own idea, build the animation from that. If I attach the reference's example image, copy only its style. If I attach nothing, design a new final frame yourself, even where the reference asks for an attachment.

START LIKE THIS
Write out the adapted prompt in full, with my content filled in. Then show me one still of the final frame and wait for my OK before you animate.

REFERENCE PROMPT
${prompt.text}`;
}
