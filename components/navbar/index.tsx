"use client";

import Link from "next/link";
import React, {
  useState,
  useRef,
  useEffect,
  CSSProperties,
} from "react";
import { useParams } from "next/navigation";
import i18nConfig from "../../i18nConfig";
import { marketingNavLinks } from "@/constants/marketing-nav-links";
import { Logo } from "../Logo";

type LinkItem = (typeof marketingNavLinks)[number];
type LinkLabel = LinkItem["label"];

interface PillRect {
  left: number;
  width: number;
}

interface HoverRect extends PillRect {
  opacity: number;
}

const TOP_MAX = 80; // top-20
const TOP_MIN = 16; // top-14

const Navbar = () => {
  const [active, setActive] = useState<LinkLabel>("Home");
  const [hovered, setHovered] = useState<LinkLabel | null>(null);
  const [hoverStyle, setHoverStyle] = useState<HoverRect>({
    opacity: 0,
    left: 0,
    width: 0,
  });
  const [activeStyle, setActiveStyle] = useState<PillRect>({
    left: 0,
    width: 0,
  });
  const [navTop, setNavTop] = useState<number>(TOP_MAX);

  const containerRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const logoHeightRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);

  const params = useParams();
  const locale = (params?.locale as string) || i18nConfig.defaultLocale;

  const getLocalizedHref = (href: string) => {
    if (locale === i18nConfig.defaultLocale) return href;
    return `/${locale}${href === "/" ? "" : href}`;
  };

  const measure = (name: LinkLabel): PillRect | null => {
    const el = itemRefs.current[name];
    const container = containerRef.current;
    if (!el || !container) return null;
    const elRect = el.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    return {
      left: elRect.left - containerRect.left,
      width: elRect.width,
    };
  };

  useEffect(() => {
    const m = measure(active);
    if (m) setActiveStyle(m);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  useEffect(() => {
    if (hovered) {
      const m = measure(hovered);
      if (m) setHoverStyle({ ...m, opacity: 1 });
    } else {
      setHoverStyle((s) => ({ ...s, opacity: 0 }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hovered]);

  // Re-measure on mount / resize (covers orientation changes)
  useEffect(() => {
    const onResize = () => {
      const m = measure(active);
      if (m) setActiveStyle(m);
      const logoEl = document.getElementById("site-logo");
      logoHeightRef.current = logoEl?.offsetHeight ?? 0;
    };
    window.addEventListener("resize", onResize);
    onResize();
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Scroll-driven top interpolation
  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current !== null) return; // throttle to one calc per frame
      rafRef.current = requestAnimationFrame(() => {
        const threshold = logoHeightRef.current || 1;
        const progress = Math.min(Math.max(window.scrollY / threshold, 0), 1);
        const nextTop = TOP_MAX - progress * (TOP_MAX - TOP_MIN);
        setNavTop(nextTop);
        rafRef.current = null;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const hoverPillStyle: CSSProperties = {
    position: "absolute",
    top: "6px",
    bottom: "6px",
    left: `${hoverStyle.left}px`,
    width: `${hoverStyle.width}px`,
    background: "#EDEBE3",
    borderRadius: "9999px",
    opacity: hoverStyle.opacity,
    transition:
      "left 0.35s cubic-bezier(0.4, 0, 0.2, 1), width 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease",
    pointerEvents: "none",
    zIndex: 1,
  };

  const activePillStyle: CSSProperties = {
    position: "absolute",
    top: "6px",
    bottom: "6px",
    left: `${activeStyle.left}px`,
    width: `${activeStyle.width}px`,
    background: "#0F1D07",
    borderRadius: "9999px",
    transition:
      "left 0.35s cubic-bezier(0.4, 0, 0.2, 1), width 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
    zIndex: 2,
  };

  return (
    <nav
      ref={containerRef}
      onMouseLeave={() => setHovered(null)}
      style={{
        top: `${navTop}px`,
        transition: "top 0.2s ease-out",
      }}
      className="
        fixed z-50
        left-1/2 -translate-x-1/2
        flex items-center justify-center gap-0.5 md:gap-1
        bg-[#FBFAF7] rounded-full shadow-lg md:shadow-sm
        px-2
        py-1
      "
    >
      {/* Hover pill - desktop only, trails the cursor between links */}
      <div style={hoverPillStyle} className="hidden md:block" />

      {/* Active pill - dark background, sits above hover pill */}
      <div style={activePillStyle} />

      {marketingNavLinks.map(({ label, href }) => {
        const isActive = active === label;
        const linkStyle: CSSProperties = {
          color: isActive ? "#8FD14F" : "#1A1A1A",
        };

        return (
          <Link href={getLocalizedHref(href)} key={label}>
            <button
              key={label}
              ref={(el) => {
                itemRefs.current[label] = el;
              }}
              onMouseEnter={() => setHovered(label)}
              onClick={() => setActive(label)}
              style={linkStyle}
              className="
              relative z-4 bg-transparent border-none outline-none cursor-pointer whitespace-nowrap font-medium
              px-2.5 py-2 text-[13px] md:text-[16px] md:px-4
              transition-colors duration-200
            "
            >
              {label}
            </button>
          </Link>
        );
      })}
    </nav>
  );
};

export default Navbar;