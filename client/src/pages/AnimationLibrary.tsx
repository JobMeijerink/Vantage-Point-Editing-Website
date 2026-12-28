import { useEffect, useMemo, useState } from "react";
import { ANIMATION_STYLES, CATEGORIES, HIGGSFIELD_URL, IS_AFFILIATE, type AnimationStyle } from "@/data/animation-library";
import type { AnimationPrompt } from "@/data/animation-prompts";
import "./animation-library.css";

const SAVED_KEY = "vpe-anim-saved";

function loadSaved(): string[] {
  try {
    return JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
  } catch {
    return [];
  }
}

function fill(prompt: string, subject: string) {
  return prompt.split("[SUBJECT]").join(subject.trim() || "[SUBJECT]");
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

function Media({ style, large }: { style: AnimationStyle; large?: boolean }) {
  if (style.video) {
    return (
      <video
        className="al-media"
        src={style.video}
        poster={style.thumbnail}
        muted
        loop
        playsInline
        autoPlay={large}
        controls={large}
        onMouseEnter={(e) => !large && e.currentTarget.play().catch(() => {})}
        onMouseLeave={(e) => !large && e.currentTarget.pause()}
      />
    );
  }
  if (style.thumbnail) return <img className="al-media" src={style.thumbnail} alt={style.name} />;
  return (
    <div className="al-media al-placeholder">
      <span>Result coming soon</span>
    </div>
  );
}

function CopyBlock({ label, text }: { label: string; text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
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
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className="al-copy">
      <div className="al-copy-head">
        <h4>{label}</h4>
        <button className={`al-btn-copy ${copied ? "is-done" : ""}`} onClick={copy}>
          {copied ? "Copied ✓" : "Copy prompt"}
        </button>
      </div>
      <p>{text}</p>
    </div>
  );
}

function PromptRow({ prompt }: { prompt: AnimationPrompt }) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await copyText(prompt.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <li className="al-prompt">
      <div className="al-prompt-head">
        <img className="al-prompt-thumb" src={prompt.image} alt="" loading="lazy" />
        <h4>
          <span className="al-prompt-num">{prompt.n}</span> {prompt.title}
        </h4>
        <button
          className={`al-btn-copy ${copied ? "is-done" : ""}`}
          onClick={copy}
          aria-label={`Copy prompt: ${prompt.title}`}
        >
          {copied ? "Copied ✓" : "Copy prompt"}
        </button>
      </div>
      <p className="al-prompt-story">{prompt.story}</p>
      <div className="al-prompt-meta">
        <span>{prompt.seconds} sec</span>
        {prompt.needsReference && <span className="al-prompt-ref">Attach your own image or clips</span>}
        <button aria-expanded={expanded} onClick={() => setExpanded((e) => !e)}>
          {expanded ? "Hide prompt" : "Read prompt"}
        </button>
      </div>
      {expanded && (
        <>
          <img className="al-prompt-full" src={prompt.image} alt={`Example frame: ${prompt.title}`} loading="lazy" />
          <pre className="al-prompt-text">{prompt.text}</pre>
        </>
      )}
    </li>
  );
}

function PromptList({ prompts, failed }: { prompts?: AnimationPrompt[]; failed: boolean }) {
  if (failed) return <p className="al-tool">The prompts didn't load. Refresh the page to try again.</p>;
  if (!prompts) return <p className="al-tool">Loading prompts…</p>;
  return (
    <>
      <p className="al-tool">
        Paste into Claude Code or another AI agent that can run Blender on your computer. Change the names, text and
        numbers to fit your own video.
      </p>
      <ul className="al-prompts">
        {prompts.map((p) => (
          <PromptRow key={p.n} prompt={p} />
        ))}
      </ul>
    </>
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

function EditPanel({ style, subject }: { style: AnimationStyle; subject: string }) {
  const [changes, setChanges] = useState("");
  const [sent, setSent] = useState(false);
  const request = changes.trim()
    ? `Edit the attached image: ${changes.trim()}. Keep the composition, lighting and framing the same.`
    : fill(style.imagePrompt, subject);
  const go = async () => {
    await copyText(request);
    window.open(HIGGSFIELD_URL, "_blank", "noopener,noreferrer");
    setSent(true);
  };
  return (
    <div className="al-edit">
      <h4>3 · Customise in Nano Banana 3</h4>
      <textarea
        value={changes}
        onChange={(e) => setChanges(e.target.value)}
        placeholder="Describe your changes, e.g. make the background mint green and add water droplets"
        rows={2}
      />
      <div className="al-edit-row">
        {style.thumbnail && (
          <a className="al-btn-ghost" href={style.thumbnail} download>
            Save example frame
          </a>
        )}
        <button className="al-btn-edit" onClick={go}>
          Copy & open Nano Banana 3 ↗
        </button>
      </div>
      <p className="al-edit-note">
        {sent
          ? "Copied. In Higgsfield: sign in, attach your image, paste the request and generate."
          : "Copies your request and opens Higgsfield. Sign in, attach the image, paste, generate."}{" "}
        Generating uses Higgsfield credits.{IS_AFFILIATE && " This is an affiliate link."}
      </p>
    </div>
  );
}

export default function AnimationLibrary() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [tab, setTab] = useState<"library" | "saved">("library");
  const [subject, setSubject] = useState("");
  const [saved, setSaved] = useState<string[]>(loadSaved);
  const [open, setOpen] = useState<AnimationStyle | null>(null);
  const [view, setView] = useState<"prompts" | "quick">("prompts");
  const [prompts, setPrompts] = useState<Record<string, AnimationPrompt[]> | null>(null);
  const [promptsFailed, setPromptsFailed] = useState(false);

  useEffect(() => {
    import("@/data/animation-prompts")
      .then((m) => setPrompts(m.ANIMATION_PROMPTS))
      .catch(() => setPromptsFailed(true));
  }, []);

  const openStyle = (s: AnimationStyle) => {
    setView("prompts");
    setOpen(s);
  };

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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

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
          <p>100 ready-made prompts in 10 styles. Pick a style, or add your own subject.</p>
          <label className="al-subject">
            <span>Your subject</span>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. a matte black electric toothbrush"
            />
          </label>
        </section>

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
              <article key={s.id} className="al-card" onClick={() => openStyle(s)}>
                <div className="al-card-media">
                  <Media style={s} />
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
                  <h3>{s.name}</h3>
                  <span className={`al-pill al-pill--${s.category.toLowerCase().replace(/[^a-z]/g, "")}`}>{s.category}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {open && (
        <div className="al-overlay" onClick={() => setOpen(null)}>
          <div className="al-modal" onClick={(e) => e.stopPropagation()}>
            <button className="al-close" onClick={() => setOpen(null)} aria-label="Close">
              ✕
            </button>
            <div className="al-modal-media">
              <Media style={open} large />
            </div>
            <div className="al-modal-body">
              <span className={`al-pill al-pill--${open.category.toLowerCase().replace(/[^a-z]/g, "")}`}>{open.category}</span>
              <h2>{open.name}</h2>
              <div className="al-tabs al-view">
                <button className={view === "prompts" ? "is-active" : ""} onClick={() => setView("prompts")}>
                  Full prompts <span className="al-count">10</span>
                </button>
                <button className={view === "quick" ? "is-active" : ""} onClick={() => setView("quick")}>
                  Your subject
                </button>
              </div>
              {view === "prompts" ? (
                <PromptList key={open.id} prompts={prompts?.[open.id]} failed={promptsFailed} />
              ) : (
                <>
                  <p className="al-tool">Best in: {open.tool}</p>
                  <CopyBlock label="1 · Start Frame" text={fill(open.imagePrompt, subject)} />
                  <CopyBlock label="2 · Motion" text={fill(open.motionPrompt, subject)} />
                  <EditPanel key={open.id} style={open} subject={subject} />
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
      )}
    </div>
  );
}
