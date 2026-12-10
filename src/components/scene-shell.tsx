"use client";
import dynamic from "next/dynamic";
import {
  Component,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
const Scene = dynamic(() => import("./scene"), { ssr: false });
class SceneBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
export function StaticPhone({
  source = "/screenshots/dark-library.webp",
  className = "",
  alt = "The actual Folio PDF library on Android",
}: {
  source?: string;
  className?: string;
  alt?: string;
}) {
  return (
    <div className={`static-phone ${className}`}>
      <div className="phone-speaker" />
      <img src={source} alt={alt} width={648} height={1152} loading="lazy" />
    </div>
  );
}
export default function SceneShell({
  stage,
  compact = false,
  className = "",
  progressRef,
}: {
  stage?: number;
  compact?: boolean;
  className?: string;
  progressRef?: RefObject<number>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const localProgress = useRef(0);
  const [enabled, setEnabled] = useState(false);
  const [seen, setSeen] = useState(false);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const size = window.matchMedia("(min-width: 768px)");
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    let supported = false;
    try {
      const c = document.createElement("canvas");
      const gl = c.getContext("webgl2") || c.getContext("webgl");
      supported = !!gl;
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {}
    const update = () => {
      setEnabled(
        supported && !media.matches && size.matches && !connection?.saveData,
      );
      setReady(false);
    };
    update();
    media.addEventListener("change", update);
    size.addEventListener("change", update);
    let intersects = false;
    const visibility = () => setActive(intersects && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        intersects = entry.isIntersecting;
        if (intersects) setSeen(true);
        visibility();
      },
      { rootMargin: "100px" },
    );
    if (ref.current) observer.observe(ref.current);
    const scroll = () => {
      if (ref.current && intersects)
        localProgress.current = Math.max(
          0,
          Math.min(
            1,
            -ref.current.getBoundingClientRect().top / window.innerHeight,
          ),
        );
    };
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
      size.removeEventListener("change", update);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  const fallback = (
    <div className="scene-static">
      <StaticPhone
        source={
          stage === 1 || stage === 2
            ? "/screenshots/reader.webp"
            : stage === 0
              ? "/screenshots/home.webp"
              : undefined
        }
      />
      <div className="fallback-paper paper-one">
        PDF
        <span />
        <span />
        <span />
      </div>
      <div className="fallback-paper paper-two">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
  return (
    <div
      ref={ref}
      className={`scene-shell ${className}`}
      role="img"
      aria-label="Three-dimensional Folio phone with floating documents"
    >
      <div className="scene-aura" />
      {enabled && seen ? (
        <SceneBoundary fallback={fallback}>
          <div
            className={`scene-loading ${ready ? "ready" : ""}`}
            aria-hidden="true"
          >
            {fallback}
          </div>
          <Scene
            stage={stage}
            compact={compact}
            active={active}
            progressRef={progressRef ?? localProgress}
            onReady={() => setReady(true)}
            onUnavailable={() => setEnabled(false)}
          />
        </SceneBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
