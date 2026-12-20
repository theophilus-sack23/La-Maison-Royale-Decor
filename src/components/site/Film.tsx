import { Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { formatDuration, type Film } from "@/lib/site";
import { cn } from "@/lib/utils";
import { noDownload } from "@/lib/video";

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Silent, looping background video. Plays only while on screen, and falls back
 * to the poster image when the visitor prefers reduced motion or autoplay is blocked.
 */
export function AmbientVideo({
  src,
  poster,
  label,
  className,
}: {
  src: string;
  poster: string;
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    // React does not reliably render the `muted` attribute, which autoplay requires.
    v.muted = true;
    if (reducedMotion()) return;
    const io = new IntersectionObserver(
      ([e]) => (e?.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.2 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      {...noDownload}
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      className={className}
    />
  );
}

/** Small round play mark used on every film poster. */
export function PlayMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex h-14 w-14 items-center justify-center rounded-full border border-ivory/70 bg-ink/30 text-ivory backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:bg-gold group-hover:text-ink",
        className,
      )}
    >
      <Play className="ml-0.5 h-5 w-5 fill-current" />
    </span>
  );
}

/**
 * A film poster that quietly previews the film (muted, looping) while hovered or
 * focused, then rests on its poster again. Nothing downloads until the first preview.
 * Renders as a button; `onOpen` decides what a click does.
 */
export function FilmPreview({
  film,
  label,
  onOpen,
  cover,
  className,
  children,
}: {
  film: Film;
  label: string;
  onOpen: () => void;
  /** Still shown at rest; defaults to the film's poster. */ cover?: string;
  className?: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [previewing, setPreviewing] = useState(false);

  const start = () => {
    const v = ref.current;
    if (!v || reducedMotion()) return;
    v.muted = true;
    setPreviewing(true);
    v.play().catch(() => setPreviewing(false));
  };
  const stop = () => {
    const v = ref.current;
    setPreviewing(false);
    if (v) v.pause();
  };

  return (
    <button
      type="button"
      onClick={onOpen}
      onPointerEnter={(e) => e.pointerType === "mouse" && start()}
      onPointerLeave={stop}
      onFocus={start}
      onBlur={stop}
      aria-label={label}
      className={cn(
        "group relative block w-full overflow-hidden bg-ink text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold",
        className,
      )}
    >
      <img
        src={cover ?? film.poster}
        alt=""
        loading="lazy"
        className={cn(
          "absolute inset-0 h-full w-full object-cover object-top transition-[transform,opacity] duration-[1200ms] group-hover:scale-105",
          previewing && "opacity-0",
        )}
      />
      <video
        {...noDownload}
        ref={ref}
        src={film.src}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        className={cn(
          "absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700",
          previewing ? "opacity-100" : "opacity-0",
        )}
      />
      <span
        className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/0 to-ink/0"
        aria-hidden
      />
      <span
        className={cn(
          "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500",
          previewing && "opacity-0",
        )}
      >
        <PlayMark />
      </span>
      <span className="absolute right-3 top-3 bg-ink/60 px-2 py-1 text-[0.7rem] font-medium tabular-nums text-ivory backdrop-blur-sm">
        {formatDuration(film.duration)}
      </span>
      {children}
    </button>
  );
}

/** Poster with a play button; plays inline with controls once tapped. */
export function FilmCard({ film, className }: { film: Film; className?: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className={cn("group", className)}>
      <div className="relative aspect-[9/16] overflow-hidden bg-ink">
        {playing ? (
          <video
            {...noDownload}
            src={film.src}
            poster={film.poster}
            controls
            autoPlay
            muted
            playsInline
            className="h-full w-full object-cover"
          />
        ) : (
          <FilmPreview
            film={film}
            label={`Play film: ${film.title}`}
            onOpen={() => setPlaying(true)}
            className="absolute inset-0 h-full"
          />
        )}
      </div>
      <figcaption className="mt-3 flex items-baseline justify-between gap-4">
        <span className="font-serif text-xl">{film.title}</span>
        <span className="text-xs tabular-nums text-muted-foreground">
          {formatDuration(film.duration)}
        </span>
      </figcaption>
    </figure>
  );
}
