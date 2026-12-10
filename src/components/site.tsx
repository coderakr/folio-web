"use client";
import {
  useEffect,
  useRef,
  useState,
  createContext,
  useContext,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  BookOpen,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Download,
  FileText,
  Folder,
  GitFork,
  Github,
  Highlighter,
  LockKeyhole,
  Menu,
  Minus,
  Palette,
  Search,
  ShieldCheck,
  Smartphone,
  Star,
  Users,
  WifiOff,
  X,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import SceneShell, { StaticPhone } from "./scene-shell";
import {
  fallbackData,
  REPOSITORY,
  RELEASES,
  type GitHubData,
} from "@/lib/github";

const DataContext = createContext<GitHubData>(fallbackData);
function DownloadLink({
  children = "Download for Android",
  small = false,
}: {
  children?: ReactNode;
  small?: boolean;
}) {
  const data = useContext(DataContext);
  const reduce = useReducedMotion();
  return (
    <motion.a
      className={`button primary ${small ? "small" : ""}`}
      href={data.downloadUrl}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.06}px, ${(e.clientY - r.top - r.height / 2) * 0.1}px)`;
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.transform = "";
      }}
    >
      <Download size={small ? 15 : 18} />
      {children}
    </motion.a>
  );
}
function Logo() {
  return (
    <a className="logo" href="#home" aria-label="Folio home">
      <img src="/icon.svg" width="33" height="33" alt="" />
      <span>
        folio<span className="logo-period">.</span>
      </span>
    </a>
  );
}
function Navigation() {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false),
    [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 30);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  const links = [
    ["Home", "home"],
    ["Features", "features"],
    ["Showcase", "showcase"],
    ["Open source", "open-source"],
  ];
  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <nav className="nav" aria-label="Main navigation">
        <Logo />
        <div className="nav-links">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <a
            href={REPOSITORY}
            className="icon-button github-nav"
            aria-label="Folio on GitHub"
          >
            <Github size={20} />
          </a>
          <DownloadLink small>Download</DownloadLink>
          <button
            ref={toggle}
            className="icon-button menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            className="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
          >
            {links.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
            <a href={REPOSITORY}>GitHub</a>
          </motion.div>
        )}
      </AnimatePresence>
      <noscript>
        <nav className="no-script-nav" aria-label="Section navigation">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <style>{`.menu-toggle,.showcase-tabs,.carousel-controls,.carousel-dots,.swatches{display:none!important}`}</style>
      </noscript>
    </header>
  );
}
const steps = [
  {
    label: "Organize",
    title: "Everything in its place.",
    text: "From the paper you saved to the book you love. Create nested folders and give every PDF a place to belong.",
    icon: Folder,
  },
  {
    label: "Read",
    title: "Get lost in the pages.",
    text: "Less interface. More imagination. Pick up where you left off, go full screen, and find your own reading rhythm.",
    icon: BookOpen,
  },
  {
    label: "Annotate",
    title: "Make every page yours.",
    text: "A thought worth keeping? Highlight a passage, draw on the page, or leave yourself a note. It all stays inside Folio.",
    icon: Highlighter,
  },
  {
    label: "Personalize",
    title: "Your space. Your style.",
    text: "Six thoughtful themes. Light or dark. PDF backgrounds that feel right for your eyes. Make yourself at home.",
    icon: Palette,
  },
];
function Story() {
  const root = useRef<HTMLElement>(null),
    [stage, setStage] = useState(0);
  const progress = useRef(0);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top center",
        end: "bottom bottom",
        onUpdate: (self) => {
          progress.current = self.progress;
        },
      });
      gsap.utils.toArray<HTMLElement>(".story-step").forEach((el, i) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => setStage(i),
          onEnterBack: () => setStage(i),
        }),
      );
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section
      ref={root}
      className="story-section section"
      id="experience"
      aria-label="The Folio reading experience"
    >
      <div className="story-sticky">
        <span className="eyebrow">A LITTLE SPACE. ENDLESS POSSIBILITIES.</span>
        <SceneShell stage={stage} progressRef={progress} />
        <div className="story-progress" aria-label="Reading experience stages">
          {steps.map((s, i) => (
            <a
              key={s.label}
              className={stage === i ? "active" : ""}
              href={`#story-${i}`}
              aria-current={stage === i ? "step" : undefined}
            >
              <s.icon size={17} />
              <span>{s.label}</span>
            </a>
          ))}
        </div>
      </div>
      <div className="story-copy">
        {steps.map((s, i) => (
          <article
            className={`story-step ${stage === i ? "active" : ""}`}
            key={s.label}
            id={`story-${i}`}
          >
            <span className="eyebrow">
              <s.icon size={15} />
              {s.label}
            </span>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
            <span className="story-detail">
              {
                [
                  "YOUR LIBRARY, BEAUTIFULLY IN ORDER",
                  "A QUIETER WAY TO READ",
                  "THOUGHTS THAT STAY WITH THE PAGE",
                  "A LITTLE MORE YOU",
                ][i]
              }
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
const featureData = [
  {
    name: "A home for every PDF.",
    copy: "Import documents or entire directories. Build a library that grows with you.",
    icon: Folder,
    type: "library",
  },
  {
    name: "Offline. Always ready.",
    copy: "On a flight. Off the grid. Your next good read is already with you.",
    icon: WifiOff,
    type: "offline",
  },
  {
    name: "Keep the good bits.",
    copy: "Highlight, draw, and add notes. Your ideas deserve a place on the page.",
    icon: Highlighter,
    type: "notes",
  },
  {
    name: "Less searching. More reading.",
    copy: "Search, sort, and favourite. Find the right document in a moment.",
    icon: Search,
    type: "search",
  },
  {
    name: "Right where you left off.",
    copy: "Resume your last page, save bookmarks, and settle back into the story.",
    icon: Bookmark,
    type: "reading",
  },
  {
    name: "Looks like you.",
    copy: "Six themes. Light and dark modes. A reading space with your personality.",
    icon: Palette,
    type: "themes",
  },
];
function FeatureVisual({ type }: { type: string }) {
  const [selected, setSelected] = useState(3);
  const colors = [
    "#ae614b",
    "#5b91bb",
    "#719276",
    "#a898c8",
    "#c58d9a",
    "#484951",
  ];
  if (type === "library")
    return (
      <div className="feature-art folders-art" aria-hidden="true">
        {["Ideas", "Good reads", "For later"].map((label, i) => (
          <div className={`mini-folder folder-${i}`} key={label}>
            <Folder size={31} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    );
  if (type === "offline")
    return (
      <div className="feature-art offline-art" aria-hidden="true">
        <div className="orbit-ring" />
        <div className="orbit-ring second" />
        <WifiOff size={36} />
        <span>All here. All yours.</span>
      </div>
    );
  if (type === "notes")
    return (
      <div className="feature-art note-art" aria-hidden="true">
        <span>Words worth coming back to.</span>
        <p>
          The best ideas begin
          <br />
          with <mark>a little curiosity.</mark>
        </p>
        <span className="handwriting">keep this thought ♡</span>
      </div>
    );
  if (type === "search")
    return (
      <div className="feature-art search-art" aria-hidden="true">
        <div className="mini-search">
          <Search size={17} />
          <span>Your next great read</span>
          <kbd>PDF</kbd>
        </div>
        <div className="search-result">
          <FileText size={19} />
          <div>
            A little guide to Folio<small>In your library</small>
          </div>
          <Star size={16} />
        </div>
      </div>
    );
  if (type === "reading")
    return (
      <div className="feature-art reading-art" aria-hidden="true">
        <div className="book-pages">
          <BookOpen size={74} strokeWidth={0.8} />
          <Bookmark size={23} fill="#b1a2ea" />
        </div>
        <span>Another page. Another possibility.</span>
        <div className="reading-track">
          <i />
        </div>
      </div>
    );
  return (
    <div
      className="feature-art themes-art"
      style={{ "--swatch": colors[selected] } as React.CSSProperties}
    >
      <div className="theme-preview" aria-hidden="true">
        <BookOpen size={34} />
        <span>A space of your own.</span>
        <i />
        <i />
      </div>
      <div className="swatches" aria-label="Preview theme colors">
        {colors.map((c, i) => (
          <button
            key={c}
            aria-label={`Preview ${["Folio", "Ocean", "Forest", "Lavender", "Rose", "Black"][i]} color`}
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
            style={{ background: c }}
          >
            {i === selected && <Check size={13} />}
          </button>
        ))}
      </div>
    </div>
  );
}
function Features() {
  return (
    <section className="section features-section" id="features">
      <div className="section-heading reveal">
        <div>
          <span className="eyebrow">THOUGHTFULLY SIMPLE</span>
          <h2>
            Less friction.
            <br />
            <span className="muted">More room to read.</span>
          </h2>
        </div>
        <p>
          Everything you need for your documents.
          <br />
          Nothing between you and the next page.
        </p>
      </div>
      <div className="feature-grid">
        {featureData.map((f) => (
          <article
            key={f.type}
            className={`feature-card ${f.type} reveal`}
            onPointerMove={(e) => {
              if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
                return;
              const r = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty(
                "--mx",
                `${e.clientX - r.left}px`,
              );
              e.currentTarget.style.setProperty(
                "--my",
                `${e.clientY - r.top}px`,
              );
            }}
          >
            <FeatureVisual type={f.type} />
            <div className="feature-text">
              <f.icon size={19} />
              <h3>{f.name}</h3>
              <p>{f.copy}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="tiny-note">
        Illustrations above explain features. The screens below are straight
        from Folio.
      </p>
    </section>
  );
}
const shots = [
  {
    image: "home",
    label: "Your PDF library",
    description: "Every document, a place of its own.",
  },
  {
    image: "nested-folders",
    label: "Room to organize",
    description: "Folders within folders. A shelf for every subject.",
  },
  {
    image: "reader",
    label: "Read & annotate",
    description: "Highlight, draw, and add notes from the reader toolbar.",
  },
  {
    image: "scroll-reader",
    label: "Find your flow",
    description: "Scroll continuously from one page to the next.",
  },
  {
    image: "dark-reader",
    label: "A quieter night",
    description: "A dark reading view for a different mood.",
  },
  {
    image: "folder-list-dark-v4",
    label: "Another perspective",
    description: "A compact list of folders and PDFs, in dark mode.",
  },
  {
    image: "fullscreen-reader",
    label: "Just you and the page",
    description: "Full-screen reading with fewer distractions.",
  },
];
function Showcase() {
  const [index, setIndex] = useState(0);
  const touch = useRef<number | null>(null);
  const move = (n: number) =>
    setIndex((i) => (i + n + shots.length) % shots.length);
  return (
    <section className="showcase-section" id="showcase">
      <div className="center-heading reveal">
        <span className="eyebrow">MADE FOR THE WAY YOU READ</span>
        <h2>A closer look at Folio.</h2>
        <p>Thoughtfully designed for every page of your reading journey.</p>
      </div>
      <div
        className="showcase-tabs"
        role="group"
        aria-label="Choose an app screenshot"
      >
        {shots.map((s, i) => (
          <button
            key={s.image}
            className={index === i ? "active" : ""}
            onClick={() => setIndex(i)}
            aria-pressed={index === i}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div
        className="carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="Folio application screenshots"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            move(1);
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            move(-1);
          }
        }}
        onPointerDown={(e) => {
          touch.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (
            touch.current !== null &&
            Math.abs(e.clientX - touch.current) > 45
          )
            move(e.clientX < touch.current ? 1 : -1);
          touch.current = null;
        }}
        onPointerCancel={() => {
          touch.current = null;
        }}
      >
        <div className="carousel-glow" />
        {shots.map((s, i) => {
          let offset = (i - index + shots.length) % shots.length;
          if (offset > 3) offset -= shots.length;
          return (
            <div
              key={s.image}
              className={`carousel-phone ${offset === 0 ? "current" : ""}`}
              style={
                {
                  "--offset": offset,
                  "--abs": Math.abs(offset),
                } as React.CSSProperties
              }
              aria-hidden={offset !== 0}
            >
              <StaticPhone
                source={`/screenshots/${s.image}.webp`}
                alt={`Actual Folio app screenshot: ${s.label}`}
              />
            </div>
          );
        })}
      </div>
      <div className="carousel-controls">
        <button
          className="icon-button"
          onClick={() => move(-1)}
          aria-label="Previous screenshot"
        >
          <ChevronLeft size={21} />
        </button>
        <div aria-live="polite" aria-atomic="true">
          <h3>{shots[index].label}</h3>
          <p>{shots[index].description}</p>
        </div>
        <button
          className="icon-button"
          onClick={() => move(1)}
          aria-label="Next screenshot"
        >
          <ChevronRight size={21} />
        </button>
      </div>
      <div className="carousel-dots">
        {shots.map((s, i) => (
          <button
            key={s.image}
            className={i === index ? "active" : ""}
            aria-label={`Show ${s.label}`}
            aria-current={i === index ? "true" : undefined}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
      <noscript>
        <div className="no-script-gallery">
          {shots.map((s) => (
            <figure key={s.image}>
              <img
                src={`/screenshots/${s.image}.webp`}
                alt={s.label}
                width="216"
                height="384"
              />
              <figcaption>{s.label}</figcaption>
            </figure>
          ))}
        </div>
      </noscript>
    </section>
  );
}
function Privacy() {
  return (
    <section className="section privacy-section">
      <div className="privacy-art reveal" aria-hidden="true">
        <div className="privacy-orbit" />
        <div className="privacy-orbit second" />
        <div className="glass-shield">
          <ShieldCheck size={148} strokeWidth={0.65} />
          <div className="protected-page">
            <FileText size={55} strokeWidth={1} />
          </div>
        </div>
        <span className="privacy-caption">
          <LockKeyhole size={12} /> ON YOUR DEVICE. IN YOUR HANDS.
        </span>
      </div>
      <div className="privacy-copy reveal">
        <span className="eyebrow">PERSONAL MEANS PERSONAL</span>
        <h2>
          Your documents
          <br />
          belong to you.
        </h2>
        <p>
          A quiet corner of the digital world. Folio keeps your library on your
          device, so you can focus on what’s on the page.
        </p>
        <ul>
          {[
            "No account required",
            "Offline reading, without a mandatory cloud connection",
            "Locally managed documents and annotations",
            "Open-source code you can explore",
          ].map((x) => (
            <li key={x}>
              <Check size={16} />
              {x}
            </li>
          ))}
        </ul>
        <p className="privacy-footnote">
          Keep your original PDFs backed up. Clearing app data or uninstalling
          Folio can remove your library and notes.
        </p>
      </div>
    </section>
  );
}
function OpenSource() {
  const data = useContext(DataContext);
  return (
    <section className="section open-section" id="open-source">
      <div className="open-copy reveal">
        <span className="eyebrow">
          <Github size={15} /> BUILT IN THE OPEN
        </span>
        <h2>
          Open source.
          <br />
          <span className="muted">Open possibilities.</span>
        </h2>
        <p>
          Great tools get better together. Explore the code, share an idea,
          report an issue, or help shape what comes next for Folio.
        </p>
        <div className="button-row">
          <a href={REPOSITORY} className="button secondary">
            <Github size={17} />
            View source code
          </a>
          <a href={`${REPOSITORY}/stargazers`} className="text-link">
            <Star size={16} />
            Star on GitHub
          </a>
        </div>
        <div className="source-small-links">
          <a href={`${REPOSITORY}/issues`}>Report an issue</a>
          <span>·</span>
          <a href={RELEASES}>Explore releases</a>
        </div>
      </div>
      <div className="repo-card reveal">
        <div className="repo-top">
          <Github size={22} />
          <span>
            coderakr <span className="muted">/</span> <strong>folio</strong>
          </span>
          <span className="public-badge">Public</span>
        </div>
        <div className="code-window">
          <div className="code-dots">
            <i />
            <i />
            <i />
            <span>a little look under the cover</span>
          </div>
          <code>
            <span className="code-comment">
              // A quiet space for your documents.
            </span>
            <br />
            <span className="code-purple">val</span> folio = ReadingSpace(
            <br />
            &nbsp;&nbsp;platform ={" "}
            <span className="code-green">&quot;Android&quot;</span>,<br />
            &nbsp;&nbsp;connection ={" "}
            <span className="code-green">&quot;Optional&quot;</span>,<br />
            &nbsp;&nbsp;possibilities ={" "}
            <span className="code-green">&quot;Yours&quot;</span>
            <br />)<span className="terminal-cursor" />
          </code>
          <span className="code-caption">
            A small illustration. The real Kotlin lives on GitHub.
          </span>
        </div>
        <div className="repo-stats">
          {[
            { icon: Star, value: data.stars, label: "Stars" },
            { icon: GitFork, value: data.forks, label: "Forks" },
            { icon: Users, value: data.contributors, label: "Contributors" },
          ].map((s) => (
            <div key={s.label}>
              <s.icon size={16} />
              <strong>{s.value ?? "—"}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
        <div className="repo-bottom">
          <span>
            <i />
            Kotlin
          </span>
          <span>
            {data.version
              ? `Latest release ${data.version}`
              : "Release details on GitHub"}
          </span>
        </div>
      </div>
    </section>
  );
}
function FinalCTA() {
  const data = useContext(DataContext);
  return (
    <section className="final-section" id="download">
      <div className="final-glow" />
      <div className="final-copy reveal">
        <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
        <h2>
          A better reading
          <br />
          experience awaits.
        </h2>
        <p>
          Give your documents a home. Make reading simpler,
          <br className="desktop-break" /> more personal, and entirely yours.
        </p>
        <div className="button-row">
          <DownloadLink>Download Folio</DownloadLink>
          <a href={REPOSITORY} className="button secondary">
            <Github size={18} />
            View on GitHub
          </a>
        </div>
        <p className="download-meta">
          <Smartphone size={13} /> Android 9+ <span>·</span>{" "}
          {data.version ?? "Latest release"}{" "}
          {data.size ? `· ${(data.size / 1024 / 1024).toFixed(1)} MB` : ""}
        </p>
        <div className="install-details">
          <details>
            <summary>New to installing an APK?</summary>
            <ol>
              <li>Download the latest Folio APK from GitHub Releases.</li>
              <li>
                Open the download on your Android device. If prompted, allow
                this browser or file manager to install apps.
              </li>
              <li>
                Tap Install, then open Folio. You can turn that install
                permission off again afterward.
              </li>
            </ol>
          </details>
          <a href={RELEASES}>View previous releases</a>
        </div>
      </div>
      <div className="final-phone">
        <SceneShell compact />
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer className="section footer">
      <div className="footer-top">
        <div>
          <Logo />
          <p>Your PDFs. Your shelves. Your reading space.</p>
        </div>
        <div className="footer-links">
          <a href={REPOSITORY}>GitHub</a>
          <a href={RELEASES}>Releases</a>
          <a href={`${REPOSITORY}/issues`}>Report an issue</a>
          <a href={`${REPOSITORY}/pulls`}>Contribute</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Folio</span>
        <span>Built for readers. Powered by open source.</span>
        <span className="footer-note">
          <BookOpen size={13} /> A little space for a good read.
        </span>
      </div>
    </footer>
  );
}
export default function Site({ initialData }: { initialData: GitHubData }) {
  const [data, setData] = useState(initialData);
  useEffect(() => {
    if (initialData.available && initialData.stars !== null) return;
    const abort = new AbortController();
    fetch("/api/github", { signal: abort.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) setData(d);
      })
      .catch(() => {});
    return () => abort.abort();
  }, [initialData]);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        anchors: true,
        autoRaf: true,
      });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) =>
        gsap.fromTo(
          el,
          { y: 25 },
          {
            y: 0,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          },
        ),
      );
      return () => lenis.destroy();
    });
    return () => media.revert();
  }, []);
  return (
    <DataContext.Provider value={data}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <section className="hero section" id="home">
          <div className="hero-grid" />
          <div className="hero-copy">
            <div className="hero-kicker">
              <span className="kicker-line" />
              OPEN SOURCE <span>·</span> OFFLINE FIRST <span>·</span> ANDROID
            </div>
            <h1>
              Your documents.
              <br />A whole new
              <br />
              <span>dimension.</span>
            </h1>
            <p>
              Meet Folio, your personal PDF library. Organize your documents,
              capture your thoughts, and rediscover the joy of reading —
              entirely offline.
            </p>
            <div className="button-row">
              <DownloadLink />
              <a className="button secondary" href={REPOSITORY}>
                <Github size={18} />
                View on GitHub
              </a>
            </div>
            <div className="hero-meta">
              Android 9+
              <span />
              No account required
              <span />
              Open source
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <SceneShell />
            <div className="scene-tag tag-top">
              <Folder size={14} />A place for every PDF
            </div>
            <div className="scene-tag tag-bottom">
              <WifiOff size={14} />
              Yours. Even offline.
            </div>
            <div className="scene-coordinate">
              A QUIETER KIND OF DIGITAL SPACE
            </div>
          </div>
          <div className="hero-bottom">
            <a href="#experience" className="scroll-cue">
              <span className="mouse-icon">
                <i />
              </span>
              SCROLL TO EXPLORE
            </a>
            <span>YOUR PDFS. YOUR SHELVES. YOUR READING SPACE.</span>
            <span className="hero-free">
              <Minus size={14} /> FREE & OPEN SOURCE
            </span>
          </div>
        </section>
        <div className="principles">
          <div>
            <BookOpen size={18} />
            <span>Made for readers</span>
          </div>
          <div>
            <WifiOff size={18} />
            <span>Works offline</span>
          </div>
          <div>
            <LockKeyhole size={18} />
            <span>No account needed</span>
          </div>
          <div>
            <Code2 size={18} />
            <span>Open by nature</span>
          </div>
        </div>
        <Story />
        <Features />
        <Showcase />
        <Privacy />
        <OpenSource />
        <FinalCTA />
      </main>
      <Footer />
    </DataContext.Provider>
  );
}
