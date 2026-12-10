import React, { useRef, useState, useEffect, useCallback } from "react";

// --- Icons ---
const PlayIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M8 5v14l11-7z" />
    </svg>
);
const PauseIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
    </svg>
);
const MutedIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16.5 12A4.5 4.5 0 0 0 14 8v1.5a3 3 0 0 1 1 2.24V12l1.5.01zM19 12c0 .94-.2 1.82-.54 2.64l1.16 1.16A8.93 8.93 0 0 0 21 12a8.94 8.94 0 0 0-9-9v1.64a7.36 7.36 0 0 1 7 7.36zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.15v1.65a8.96 8.96 0 0 0 3.54-1.5l1.99 2 1.27-1.27L4.27 3zM12 4 9.91 6.09 12 8.18V4z" />
    </svg>
);
const UnmutedIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4zM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54z" />
    </svg>
);

function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
}
function lerp(a, b, t) {
    return a + (b - a) * t;
}

function ControlButton({ onClick, label, children }) {
    const [hover, setHover] = useState(false);
    return (
        <button
            onClick={onClick}
            aria-label={label}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
                width: "40px",
                height: "40px",
                borderRadius: "9999px",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                background: hover ? "rgba(255,255,255,0.28)" : "rgba(0,0,0,0.35)",
                backdropFilter: "blur(6px)",
                transition: "background 0.2s ease, transform 0.2s ease",
                transform: hover ? "scale(1.06)" : "scale(1)",
            }}
        >
            {children}
        </button>
    );
}

const defaultShowcaseItem = {
    id: "image-section",
    title: "We design, build and ship world-class products",
    textColor: "#FFFFFF",
    bgColor: "#A382FF",
    type: "image",
    src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1600&q=80",
};



export default function ScrollWidthShowcase({ item = defaultShowcaseItem }) {
    const trackRef = useRef(null);
    const videoRef = useRef(null);
    const [visualState, setVisualState] = useState({
        width: 92,
        radius: 28,
        height: 80,
    });
    const [playing, setPlaying] = useState(true);
    const [muted, setMuted] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
            if (!trackRef.current) return;
            const rect = trackRef.current.getBoundingClientRect();
            const vh = window.innerHeight;

            // 1. Calculate expansion as section reaches top
            // 0 = top of section at middle of screen, 1 = top of section hits top of screen
            const enterDistance = vh * 0.5;
            const enterProgress = clamp((enterDistance - rect.top) / enterDistance, 0, 1);

            // 2. Calculate exit shrink as the section unpins and scrolls UP out of view
            const bottomDistance = rect.bottom;
            let exitProgress = 0;
            if (bottomDistance < vh) {
                // As the bottom edge moves up into the screen, reduce size simultaneously with scroll
                exitProgress = clamp((vh - bottomDistance) / vh, 0, 1);
            }

            // Base sizes
            const insetWidth = 92;
            const insetRadius = 28;
            const insetHeight = 80;

            if (exitProgress > 0) {
                // Shrinking WHILE scrolling up and out
                setVisualState({
                    width: lerp(100, insetWidth, exitProgress),
                    radius: lerp(0, insetRadius, exitProgress),
                    height: lerp(100, insetHeight, exitProgress),
                });
            } else {
                // Expanding IN while pinning
                setVisualState({
                    width: lerp(insetWidth, 100, enterProgress),
                    radius: lerp(insetRadius, 0, enterProgress),
                    height: lerp(insetHeight, 100, enterProgress),
                });
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const togglePlay = useCallback(() => {
        setPlaying((p) => {
            if (videoRef.current) {
                if (p) videoRef.current.pause();
                else videoRef.current.play().catch(() => { });
            }
            return !p;
        });
    }, []);

    const toggleMute = useCallback(() => {
        setMuted((m) => {
            if (videoRef.current) videoRef.current.muted = !m;
            return !m;
        });
    }, []);

    return (
        <div
            ref={trackRef}
            style={{
                height: "180vh", // Reduced height so it flows naturally into the exit scroll
                position: "relative",
                background: item.bgColor,
                fontFamily: "sans-serif",
            }}
        >
            <div
                style={{
                    position: "sticky",
                    top: 0,
                    height: "100vh",
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                }}
            >
                <div
                    style={{
                        width: `${visualState.width}%`,
                        height: `${visualState.height}vh`,
                        borderRadius: `${visualState.radius}px`,
                        position: "relative",
                        overflow: "hidden",
                        boxShadow: visualState.width < 99 ? "0 20px 40px rgba(0,0,0,0.15)" : "none",
                        willChange: "width, height, border-radius",
                    }}
                >
                    {item.type === "video" ? (
                        <video
                            ref={videoRef}
                            src={item.src}
                            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                            muted={muted}
                            loop
                            playsInline
                            autoPlay
                        />
                    ) : (
                        <img
                            src={item.src}
                            alt=""
                            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                        />
                    )}

                    <div
                        style={{
                            position: "absolute",
                            top: "48px",
                            left: "48px",
                            right: "48px",
                            color: item.textColor,
                            fontSize: "clamp(2rem, 5vw, 4.5rem)",
                            fontWeight: 700,
                            letterSpacing: "-0.03em",
                            lineHeight: 1.05,
                            zIndex: 2,
                        }}
                    >
                        {item.title}
                    </div>

                    {item.type === "video" && (
                        <div
                            style={{
                                position: "absolute",
                                bottom: "32px",
                                right: "32px",
                                display: "flex",
                                gap: "8px",
                                zIndex: 3,
                            }}
                        >
                            <ControlButton onClick={togglePlay} label={playing ? "Pause" : "Play"}>
                                {playing ? <PauseIcon /> : <PlayIcon />}
                            </ControlButton>
                            <ControlButton onClick={toggleMute} label={muted ? "Unmute" : "Mute"}>
                                {muted ? <MutedIcon /> : <UnmutedIcon />}
                            </ControlButton>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}