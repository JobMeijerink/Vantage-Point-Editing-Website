import { useEffect, useMemo, useRef, useState } from "react";
import { ANIMATION_STYLES, CATEGORIES, HIGGSFIELD_AFFILIATE_URL, HIGGSFIELD_URL, type AnimationStyle } from "@/data/animation-library";
import type { AnimationPrompt } from "@/data/animation-prompts";
import type { Match } from "@/data/animation-search";
import "./animation-library.css";

const SAVED_KEY = "vpe-anim-saved";

function loadSaved(): string[] {
  try {
    return JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
  } catch {
    return [];
  }
}

function Logo() {
  return (
    <svg viewBox="0 0 230 110" className="al-logo" aria-label="Vantage Point Editing">
      <defs>
        <linearGradient id="al-e" gradientUnits="userSpaceOnUse" x1="162" y1="0" x2="215" y2="0">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="25%" stopColor="#3b82f6" />
          <stop offset="55%" stopColor="#a855f7" />
          <stop offset="80%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>
      <g fill="none" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M 7 7 L 40 95 L 73 7" stroke="#f2f2f2" strokeWidth="11" />
        <path d="M 23 7 L 40 53 L 57 7" stroke="#22d3ee" strokeWidth="11" opacity="0.55" />
        <path d="M 93 103 L 93 7 L 122 7 A 24 24 0 0 1 122 55 L 93 55" stroke="#f2f2f2" strokeWidth="14" />
        <path d="M 215 7 L 162 7 L 162 103 L 215 103" stroke="url(#al-e)" strokeWidth="14" />
        <path d="M 162 55 L 205 55" stroke="url(#al-e)" strokeWidth="14" />
      </g>
    </svg>
  );
}

const stillOnly = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Silent looping clip. Loads and plays only while it is on screen. */
function Clip({ src, poster, label, className }: { src: string; poster?: string; label?: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || stillOnly()) return;
    video.muted = true;
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    seen.observe(video);
    return () => seen.disconnect();
  }, [src]);
  return <video ref={ref} className={className} src={src} poster={poster} aria-label={label} muted loop playsInline preload="none" />;
}

function CardMedia({ style }: { style: AnimationStyle }) {
  if (style.video) return <Clip className="al-media" src={style.video} poster={style.thumbnail} />;
  if (style.thumbnail) return <img className="al-media" src={style.thumbnail} alt="" />;
  return (
    <div className="al-media al-placeholder">
      <span>Result coming soon</span>
    </div>
  );
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(t);
  }, [copied]);
  return (
    <button
      className={`al-btn-copy ${copied ? "is-done" : ""}`}
      aria-label={`Copy prompt: ${label}`}
      onClick={async () => {
        await copyText(text);
        setCopied(true);
      }}
    >
      {copied ? "Copied ✓" : "Copy prompt"}
    </button>
  );
}

/** Small version of a prompt's image: p001.webp -> t001.webp */
const thumb = (p: AnimationPrompt) => p.image.replace("/p", "/t");
const Thumb = ({ prompt }: { prompt: AnimationPrompt }) => (
  <span className="al-thumb">
    <img src={thumb(prompt)} alt="" loading="lazy" />
    {prompt.video && <i>▶</i>}
  </span>
);
const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Describe a change to the example image, then continue in Nano Banana 3 with everything ready to paste. */
function NanoBanana({ prompt, idea }: { prompt: AnimationPrompt; idea: string }) {
  const [changes, setChanges] = useState(idea && `Make it about: ${idea}`);
  const [sent, setSent] = useState<"new" | "existing" | null>(null);
  const go = async (account: "new" | "existing") => {
    const save = document.createElement("a");
    save.href = prompt.image;
    save.download = `${slug(prompt.title)}.webp`;
    save.click();
    const copied = copyText(
      `Edit the attached image. ${changes.trim()}\n\nKeep the same visual style, composition, lighting, framing and 16:9 format.`,
    );
    window.open(account === "new" ? HIGGSFIELD_AFFILIATE_URL : HIGGSFIELD_URL, "_blank", "noopener");
    await copied;
    setSent(account);
  };
  return (
    <div className="al-edit">
      <h4>Customise this image in Nano Banana 3</h4>
      <textarea
        autoFocus
        value={changes}
        onChange={(e) => setChanges(e.target.value)}
        aria-label="What should change in the image"
        placeholder="What should change? E.g. make the background mint green and swap the coins for coffee beans"
        rows={2}
      />
      <p className="al-edit-note" aria-live="polite">
        {sent === "new"
          ? "Image saved and request copied. Create your Higgsfield account, open Nano Banana 3 there, then attach the image and paste."
          : sent === "existing"
            ? "Image saved and request copied. Attach the image, paste and generate."
            : "Both buttons save the image, copy your request and open Higgsfield. Generating uses Higgsfield credits."}
      </p>
      <div className="al-edit-row">
        <button className="al-btn-edit" disabled={!changes.trim()} onClick={() => go("new")}>
          I'm new to Higgsfield ↗
        </button>
        <button className="al-btn-ghost" disabled={!changes.trim()} onClick={() => go("existing")}>
          I have an account ↗
        </button>
      </div>
      <p className="al-edit-note">“I'm new to Higgsfield” is an affiliate link. I earn a commission if you purchase through this link.</p>
    </div>
  );
}

type Search = typeof import("@/data/animation-search");

/** One prompt text with its own copy button. */
function Version({ title, note, text, mine }: { title: string; note: string; text: string; mine?: boolean }) {
  const [full, setFull] = useState(false);
  return (
    <div className={`al-version ${mine ? "is-mine" : ""}`}>
      <div className="al-version-head">
        <h4>{title}</h4>
        <CopyButton text={text} label={title} />
      </div>
      <p>{note}</p>
      <div className={`al-prompt-text ${full ? "is-full" : ""}`}>
        <pre>{text}</pre>
      </div>
      <button className="al-link" aria-expanded={full} onClick={() => setFull((v) => !v)}>
        {full ? "Show less" : "Read full prompt"}
      </button>
    </div>
  );
}

function IdeaForm({ idea, onSubmit, button, big }: { idea: string; onSubmit: (idea: string) => void; button: string; big?: boolean }) {
  const [draft, setDraft] = useState(idea);
  useEffect(() => setDraft(idea), [idea]);
  return (
    <form
      className={`al-idea ${big ? "is-big" : ""}`}
      onSubmit={(e) => {
        e.preventDefault();
        if (draft.trim()) onSubmit(draft.trim());
      }}
    >
      <input
        value={draft}
        maxLength={400}
        enterKeyHint="search"
        onChange={(e) => setDraft(e.target.value)}
        aria-label="Describe what you want to create"
        placeholder={big ? "Describe what you want to create" : "Describe your video to adapt this prompt"}
      />
      <button type="submit">{button}</button>
    </form>
  );
}

function PromptDetail({
  prompt,
  idea,
  search,
  onIdea,
}: {
  prompt: AnimationPrompt;
  idea: string;
  search: Search | null;
  onIdea: (idea: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  return (
    <div className="al-detail">
      <div className="al-detail-head">
        <h3>
          <span className="al-prompt-num">{prompt.n}</span> {prompt.title}
        </h3>
        <div className="al-detail-actions">
          <a className="al-btn-ghost" href={prompt.image} download={`${slug(prompt.title)}.webp`}>
            Save image
          </a>
          <button className="al-btn-edit" aria-expanded={editing} onClick={() => setEditing((v) => !v)}>
            Customise in Nano Banana 3
          </button>
        </div>
      </div>
      <p className="al-prompt-story">
        {prompt.story} <span className="al-prompt-sec">{prompt.seconds} sec</span>
      </p>
      {editing && <NanoBanana key={idea} prompt={prompt} idea={idea} />}
      <IdeaForm idea={idea} onSubmit={onIdea} button={idea ? "Update" : "Adapt"} />
      <div className={`al-versions ${idea ? "is-pair" : ""}`}>
        {idea && search && (
          <Version
            key={idea}
            mine
            title="Your version"
            note="Same style, camera, length and settings, with your idea in it."
            text={search.adaptPrompt(prompt, idea)}
          />
        )}
        <Version
          title="Original prompt"
          note={
            prompt.needsReference
              ? "Recreates the image above. Save it and attach it with this prompt."
              : "Recreates the image above. Attach it for a closer result."
          }
          text={prompt.text}
        />
      </div>
    </div>
  );
}

const EXAMPLES = ["My road trip from Lisbon to Athens", "How coffee prices went up in 10 years", "Logo reveal for my agency"];

export default function AnimationLibrary() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [tab, setTab] = useState<"library" | "saved">("library");
  const [idea, setIdea] = useState("");
  const [search, setSearch] = useState<Search | null>(null);
  const [matches, setMatches] = useState<Match[] | null>(null);
  const [saved, setSaved] = useState<string[]>(loadSaved);
  const [open, setOpen] = useState<AnimationStyle | null>(null);
  const [prompts, setPrompts] = useState<Record<string, AnimationPrompt[]> | null>(null);
  const [promptsFailed, setPromptsFailed] = useState(false);

  useEffect(() => {
    Promise.all([import("@/data/animation-prompts"), import("@/data/animation-search")])
      .then(([p, s]) => {
        setPrompts(p.ANIMATION_PROMPTS);
        setSearch(s);
      })
      .catch(() => setPromptsFailed(true));
  }, []);

  const [picked, setPicked] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  const openStyle = (s: AnimationStyle) => {
    setPicked(0);
    setOpen(s);
  };
  const openMatch = (m: Match) => {
    const style = ANIMATION_STYLES.find((s) => s.id === m.styleId);
    if (!style) return;
    setOpen(style);
    setPicked(m.index);
    scroller.current?.scrollTo({ top: 0, behavior: "smooth" });
  };
  const find = (text: string) => {
    if (!search) return;
    const found = search.findPrompts(text);
    setIdea(text);
    setMatches(found);
    if (found[0]) openMatch(found[0]);
  };
  const changeIdea = (text: string) => {
    setIdea(text);
    setMatches(search?.findPrompts(text) ?? null);
  };
  const close = () => {
    setZoomed(false);
    setOpen(null);
  };

  const stylePrompts = open ? prompts?.[open.id] : undefined;
  const current = stylePrompts?.[picked];
  const count = stylePrompts?.length ?? 0;
  const isBest = !!current && matches?.[0]?.prompt.n === current.n;
  const otherMatches = matches?.filter((m) => m.prompt.n !== current?.n).slice(0, 4) ?? [];
  const step = (by: number) => count && setPicked((i) => (i + by + count) % count);
  const pick = (i: number) => {
    setPicked(i);
    scroller.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return zoomed ? setZoomed(false) : close();
      if ((e.target as HTMLElement).matches?.("input, textarea")) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Keep the page behind the popup from scrolling.
  useEffect(() => {
    if (!open) return;
    const before = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = before;
    };
  }, [open]);

  useEffect(() => {
    document.title = "Animation Library | Vantage Point Editing";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
    } catch {
      /* storage unavailable */
    }
  }, [saved]);

  const toggleSave = (id: string) =>
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const list = useMemo(
    () =>
      ANIMATION_STYLES.filter((s) => (tab === "saved" ? saved.includes(s.id) : true)).filter(
        (s) => category === "All" || s.category === category,
      ),
    [tab, saved, category],
  );

  return (
    <div className="al-page">
      <header className="al-header">
        <a href="/" aria-label="Home">
          <Logo />
        </a>
        <nav className="al-tabs">
          <button className={tab === "library" ? "is-active" : ""} onClick={() => setTab("library")}>
            Library
          </button>
          <button className={tab === "saved" ? "is-active" : ""} onClick={() => setTab("saved")}>
            Saved {saved.length > 0 && <span className="al-count">{saved.length}</span>}
          </button>
        </nav>
      </header>

      <main className="al-main">
        <section className="al-hero">
          <span className="al-chevron">&gt;&gt;</span>
          <h1>
            Viral Animation <span className="al-rainbow">Library</span>
          </h1>
          <p>Tell us what you want to create and get the best prompt for it, adapted to your idea.</p>
          <IdeaForm big idea={idea} onSubmit={find} button="Find my prompt" />
          {promptsFailed && <p className="al-search-note">Search didn't load. Refresh the page to try again.</p>}
          {matches && matches.length === 0 ? (
            <p className="al-search-note">
              No close match for “{idea}”. Try adding what's in the video, like a map, chart, phone or logo. Or open any
              style below: every prompt there is now adapted to your idea.
            </p>
          ) : (
            <div className="al-examples">
              <span>Try:</span>
              {EXAMPLES.map((x) => (
                <button key={x} onClick={() => find(x)}>
                  {x}
                </button>
              ))}
            </div>
          )}
        </section>

        <h2 className="al-browse">Or browse 100 prompts in 10 styles</h2>
        <div className="al-filters">
          {CATEGORIES.map((c) => (
            <button key={c} className={category === c ? "is-active" : ""} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>

        {list.length === 0 ? (
          <p className="al-empty">
            {tab === "saved" ? "Nothing saved yet. Tap ☆ on a style to save it." : "No styles in this category."}
          </p>
        ) : (
          <div className="al-grid">
            {list.map((s, i) => (
              <article
                key={s.id}
                className="al-card"
                onClick={() => openStyle(s)}
              >
                <div className="al-card-media">
                  <CardMedia style={s} />
                  <span className="al-num">{String(i + 1).padStart(2, "0")}</span>
                  <button
                    className={`al-star ${saved.includes(s.id) ? "is-on" : ""}`}
                    aria-label={saved.includes(s.id) ? "Remove from saved" : "Save"}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSave(s.id);
                    }}
                  >
                    {saved.includes(s.id) ? "★" : "☆"}
                  </button>
                </div>
                <div className="al-card-body">
                  <h3>
                    <button className="al-card-open">{s.name}</button>
                  </h3>
                  <span className={`al-pill al-pill--${s.category.toLowerCase().replace(/[^a-z]/g, "")}`}>{s.category}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {open && (
        <div className="al-overlay" onClick={close}>
          <div className="al-modal" role="dialog" aria-modal="true" aria-label={open.name} onClick={(e) => e.stopPropagation()}>
            <button className="al-close" onClick={close} aria-label="Close">
              ✕
            </button>
            <div className="al-scroll" ref={scroller}>
              <div className="al-preview">
                {current ? (
                  <button className="al-preview-open" onClick={() => setZoomed(true)} aria-label={`Open full screen: ${current.title}`}>
                    {current.video ? (
                      <Clip key={current.n} src={current.video} poster={current.image} label={current.title} />
                    ) : (
                      <img key={current.n} src={current.image} style={{ backgroundImage: `url(${thumb(current)})` }} alt={current.title} />
                    )}
                    <span className="al-preview-hint">Click to enlarge</span>
                  </button>
                ) : (
                  open.thumbnail && <img src={open.thumbnail} alt={open.name} />
                )}
                {current && (
                  <>
                    <button className="al-arrow al-arrow--prev" onClick={() => step(-1)} aria-label="Previous prompt">
                      ‹
                    </button>
                    <button className="al-arrow al-arrow--next" onClick={() => step(1)} aria-label="Next prompt">
                      ›
                    </button>
                    <span className="al-preview-count">
                      {picked + 1} / {count}
                    </span>
                  </>
                )}
              </div>
              <p className="al-preview-note">
                {current?.blender
                  ? "This preview was made in Blender. If you spot a glitch, let me know."
                  : "These are previews, not Blender renders. They show the style and the idea of the movement. If you spot a glitch, let me know."}
              </p>

              <div className="al-modal-body">
                <h2>{open.name}</h2>
                {promptsFailed && <p className="al-tool">The prompts didn't load. Refresh the page to try again.</p>}
                {!promptsFailed && !current && <p className="al-tool">Loading prompts…</p>}
                {current && stylePrompts && (
                  <>
                    {isBest && <p className="al-best">Best match for “{idea}”</p>}
                    <PromptDetail key={current.n} prompt={current} idea={idea} search={search} onIdea={changeIdea} />
                    {otherMatches.length > 0 && (
                      <>
                        <h4 className="al-more">Also fits your idea</h4>
                        <div className="al-picker">
                          {otherMatches.map((m) => (
                            <button key={m.prompt.n} onClick={() => openMatch(m)}>
                              <Thumb prompt={m.prompt} />
                              <span>
                                <b>{m.prompt.n}</b> {m.prompt.title}
                              </span>
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                    <h4 className="al-more">All {count} {open.name} prompts</h4>
                    <div className="al-picker">
                      {stylePrompts.map((p, i) => (
                        <button
                          key={p.n}
                          className={i === picked ? "is-active" : ""}
                          aria-current={i === picked}
                          onClick={() => pick(i)}
                        >
                          <Thumb prompt={p} />
                          <span>
                            <b>{p.n}</b> {p.title}
                          </span>
                        </button>
                      ))}
                    </div>
                    <p className="al-tool">
                      Paste a prompt into Claude Code or another AI agent that can run Blender on your computer. Change
                      the names, text and numbers to fit your own video.
                    </p>
                  </>
                )}
                <div className="al-tip">
                  <strong>Tip:</strong> {open.tip}
                </div>
                <button className={`al-btn-save ${saved.includes(open.id) ? "is-on" : ""}`} onClick={() => toggleSave(open.id)}>
                  {saved.includes(open.id) ? "★ Saved" : "☆ Save style"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {open && zoomed && current && (
        <div className="al-zoom" role="dialog" aria-modal="true" aria-label={current.title} onClick={() => setZoomed(false)}>
          {current.video ? (
            <Clip key={current.n} src={current.video} poster={current.image} label={current.title} />
          ) : (
            <img src={current.image} alt={current.title} />
          )}
          <button className="al-close" onClick={() => setZoomed(false)} aria-label="Close image">
            ✕
          </button>
          {[-1, 1].map((by) => (
            <button
              key={by}
              className={`al-arrow al-arrow--${by < 0 ? "prev" : "next"}`}
              aria-label={by < 0 ? "Previous image" : "Next image"}
              onClick={(e) => {
                e.stopPropagation();
                step(by);
              }}
            >
              {by < 0 ? "‹" : "›"}
            </button>
          ))}
          <p>
            {current.n} · {current.title}
          </p>
        </div>
      )}
    </div>
  );
}
