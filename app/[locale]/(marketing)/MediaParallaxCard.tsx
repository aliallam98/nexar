import React, {
    useRef,
    useEffect,
    useState,
    useMemo,
    type CSSProperties,
    type MouseEventHandler,
    type ReactNode,
} from "react";

/* ============================================================================
   useScrollParallax
   Tracks an element's vertical position in the viewport and returns a
   percentage offset (0 when centered in the viewport). rAF-throttled,
   passive listeners, cleans up on unmount, disabled by prefers-reduced-motion.
============================================================================ */
interface UseScrollParallaxOptions {
    /** Parallax strength, 0 (none) to ~0.6 (strong). */
    intensity: number;
    /** Force-disable the effect (also auto-disabled by prefers-reduced-motion). */
    disabled?: boolean;
}

function useScrollParallax(
    ref: React.RefObject<HTMLElement>,
    { intensity, disabled = false }: UseScrollParallaxOptions
): number {
    const [offset, setOffset] = useState(0);
    const rafRef = useRef<number | null>(null);

    useEffect(() => {
        if (disabled) {
            setOffset(0);
            return;
        }

        const measure = () => {
            const el = ref.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const vh = window.innerHeight || document.documentElement.clientHeight;
            const elCenter = rect.top + rect.height / 2;
            const viewCenter = vh / 2;
            const span = vh / 2 + rect.height / 2;
            const progress = span > 0 ? (elCenter - viewCenter) / span : 0;
            const clamped = Math.max(-1, Math.min(1, progress));
            setOffset(-clamped * intensity * 100);
            rafRef.current = null;
        };

        const onScrollOrResize = () => {
            if (rafRef.current == null) {
                rafRef.current = requestAnimationFrame(measure);
            }
        };

        measure();
        window.addEventListener("scroll", onScrollOrResize, { passive: true });
        window.addEventListener("resize", onScrollOrResize);
        return () => {
            window.removeEventListener("scroll", onScrollOrResize);
            window.removeEventListener("resize", onScrollOrResize);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [ref, intensity, disabled]);

    return offset;
}

/* ============================================================================
   MediaParallaxCard
============================================================================ */

export type MediaType = "image" | "video";

export type MediaOverlayAlign =
    | "bottom-left"
    | "bottom-right"
    | "top-left"
    | "top-right"
    | "center"
    | "none";

export interface MediaParallaxCardProps {
    /** Image or video URL. Required. */
    src: string;
    /** Force the media type. Auto-detected from the file extension if omitted. */
    type?: MediaType;
    /** Poster frame shown before a video loads/plays. */
    poster?: string;
    /** CSS `aspect-ratio` value, e.g. `"4 / 5"`, `"16 / 9"`, `"1 / 1"`. @default "4 / 5" */
    ratio?: string;
    /** Parallax strength from 0 (static) to ~0.6 (strong). @default 0.25 */
    intensity?: number;
    /** How much the media is oversized so its edges never show while it shifts. @default 1.15 */
    scale?: number;
    /** Corner radius in pixels. @default 20 */
    radius?: number;
    /** Small caps label, positioned per `align`. */
    eyebrow?: string;
    /** Headline text, positioned per `align`. */
    title?: string;
    /** Where the eyebrow/title (or `children`) sit inside the card. @default "bottom-left" */
    align?: MediaOverlayAlign;
    /** Adds a gradient scrim behind the overlay text for legibility. @default true */
    overlay?: boolean;
    /** Autoplay when `type` is `"video"`. @default true */
    autoPlay?: boolean;
    /** Loop when `type` is `"video"`. @default true */
    loop?: boolean;
    /** Mute when `type` is `"video"` (required by browsers for autoplay). @default true */
    muted?: boolean;
    /** `playsinline` when `type` is `"video"`. @default true */
    playsInline?: boolean;
    /** Force-disable the scroll effect (also auto-disabled by prefers-reduced-motion). @default false */
    disableParallax?: boolean;
    /** Click handler. When provided, the card renders as a `<button>`. */
    onClick?: MouseEventHandler<HTMLButtonElement | HTMLDivElement>;
    /** Extra class names on the outer card element. */
    className?: string;
    /** Inline styles merged onto the outer card element. */
    style?: CSSProperties;
    /** Custom overlay content. Replaces the default eyebrow/title block when provided. */
    children?: ReactNode;
}

/**
 * A card that holds an image or video and drifts it vertically as the page
 * scrolls — the frame stays fixed, the media moves inside it.
 *
 * @example
 * <MediaParallaxCard
 *   src="/media/hero.jpg"
 *   eyebrow="Architecture"
 *   title="The Pique of Home Design"
 *   ratio="4 / 5"
 *   intensity={0.3}
 * />
 */
export function MediaParallaxCard({
    src,
    type,
    poster,
    ratio = "4 / 5",
    intensity = 0.25,
    scale = 1.15,
    radius = 20,
    eyebrow,
    title,
    align = "bottom-left",
    overlay = true,
    autoPlay = true,
    loop = true,
    muted = true,
    playsInline = true,
    disableParallax = false,
    onClick,
    className = "",
    style,
    children,
}: MediaParallaxCardProps) {
    const ref = useRef<HTMLDivElement | null>(null);
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        setReducedMotion(mq.matches);
        const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
        mq.addEventListener?.("change", handler);
        return () => mq.removeEventListener?.("change", handler);
    }, []);

    const offset = useScrollParallax(ref as React.RefObject<HTMLElement>, {
        intensity,
        disabled: disableParallax || reducedMotion,
    });

    const resolvedType: MediaType = useMemo(() => {
        if (type) return type;
        return /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(src) ? "video" : "image";
    }, [type, src]);

    const alignStyles: CSSProperties | null = {
        "bottom-left": { justifyContent: "flex-end", alignItems: "flex-start", textAlign: "left" },
        "bottom-right": { justifyContent: "flex-end", alignItems: "flex-end", textAlign: "right" },
        "top-left": { justifyContent: "flex-start", alignItems: "flex-start", textAlign: "left" },
        "top-right": { justifyContent: "flex-start", alignItems: "flex-end", textAlign: "right" },
        center: { justifyContent: "center", alignItems: "center", textAlign: "center" },
        none: null,
    }[align];

    const cardStyle: CSSProperties = {
        position: "relative",
        display: "block",
        width: "100%",
        aspectRatio: ratio,
        borderRadius: `${radius}px`,
        overflow: "hidden",
        border: "none",
        padding: 0,
        margin: 0,
        cursor: onClick ? "pointer" : "default",
        background: "#111",
        textAlign: "left",
        WebkitTapHighlightColor: "transparent",
        ...style,
    };

    const mediaWrapStyle: CSSProperties = {
        position: "absolute",
        inset: 0,
        transform: `translate3d(0, ${offset}%, 0) scale(${scale})`,
        transition: "transform 0.35s cubic-bezier(.16,1,.3,1)",
        willChange: "transform",
    };

    const mediaStyle: CSSProperties = {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block",
    };

    const content = (
        <>
            <div style={mediaWrapStyle}>
                {resolvedType === "video" ? (
                    <video
                        src={src}
                        poster={poster}
                        autoPlay={autoPlay}
                        loop={loop}
                        muted={muted}
                        playsInline={playsInline}
                        style={mediaStyle}
                    />
                ) : (
                    <img src={src} alt={title || eyebrow || ""} style={mediaStyle} />
                )}
            </div>

            {overlay && (
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background:
                            "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 32%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)",
                        pointerEvents: "none",
                    }}
                />
            )}

            {(children || eyebrow || title) && alignStyles && (
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        flexDirection: "column",
                        padding: "1.25rem",
                        pointerEvents: "none",
                        ...alignStyles,
                    }}
                >
                    {children ? (
                        children
                    ) : (
                        <div>
                            {eyebrow && (
                                <div
                                    style={{
                                        fontSize: "0.68rem",
                                        letterSpacing: "0.14em",
                                        textTransform: "uppercase",
                                        color: "rgba(255,255,255,0.75)",
                                        marginBottom: "0.5rem",
                                    }}
                                >
                                    {eyebrow}
                                </div>
                            )}
                            {title && (
                                <div
                                    style={{
                                        fontWeight: 500,
                                        fontSize: "1.35rem",
                                        lineHeight: 1.15,
                                        color: "#F6F4EE",
                                        maxWidth: "20ch",
                                    }}
                                >
                                    {title}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}
        </>
    );

    if (onClick) {
        return (
            <button
                ref={ref}
                onClick={onClick}
                className={`mpc-card ${className}`}
                style={cardStyle}
            >
                {content}
            </button>
        );
    }

    return (
        <div ref={ref} className={`mpc-card ${className}`} style={cardStyle}>
            {content}
        </div>
    );
}

export default MediaParallaxCard;