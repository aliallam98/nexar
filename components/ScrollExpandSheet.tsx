"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface ScrollExpandSheetProps {
  /** Controls visibility of the sheet. */
  isOpen: boolean;
  /** Called when the sheet requests to close (button, backdrop, or Escape). */
  onClose: () => void;
  /** Background color of the main sheet card. */
  bgColor?: string;
  /** Header slot — rendered above `children`, inside the same card. */
  headerContent?: React.ReactNode;
  /** Body slot. */
  children?: React.ReactNode;
  /** Accessible label for the dialog (falls back to a generic label). */
  ariaLabel?: string;
  /** Distance in px over which the width/radius morph completes. */
  morphDistance?: number;
  /** Element to portal into. Defaults to document.body. */
  container?: Element;
}

const SCROLL_MORPH_DEFAULT = 200;

/**
 * A bottom-sheet modal that slides up over the page and morphs from a
 * floating card (92% width, rounded top corners) into a full-bleed view
 * (100% width, square corners) as the user scrolls through its content.
 *
 * Production notes:
 * - Renders via a portal so stacking/z-index context of the caller can't
 *   clip or interfere with the overlay.
 * - Locks body scroll without causing a layout shift (compensates for the
 *   scrollbar's width) and restores the original scroll position on close.
 * - The width/radius/shadow morph is driven by a single GSAP ScrollTrigger
 *   scrub tween tied to the sheet's own scroller, rather than a manual
 *   scroll listener + rAF throttle + quickTo — ScrollTrigger already
 *   batches scroll reads per frame and ties the tween playhead directly
 *   to scroll position.
 * - Uses `flexShrink: 0` on the card so long content is never clipped by
 *   the flex layout (the bug that caused "can't scroll to see the rest").
 * - Respects prefers-reduced-motion by skipping the slide/morph tweens.
 * - Traps focus while open and restores it to the previously focused
 *   element on close; closes on Escape.
 * - SSR-safe: all DOM/window access is deferred to effects.
 */
export default function ScrollExpandSheet({
  isOpen,
  onClose,
  bgColor = "#EDEBE3",
  headerContent,
  children,
  ariaLabel = "Expanded content",
  morphDistance = SCROLL_MORPH_DEFAULT,
  container,
}: ScrollExpandSheetProps) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const closing = useRef(false);
  const prevFocused = useRef<HTMLElement | null>(null);
  const prevBodyStyles = useRef<{ overflow: string; paddingRight: string }>({
    overflow: "",
    paddingRight: "",
  });

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  // ---- Body scroll lock (no layout shift) + focus restore -----------------
  useLayoutEffect(() => {
    if (typeof document === "undefined") return;

    if (isOpen) {
      prevFocused.current = document.activeElement as HTMLElement | null;

      const scrollbarWidth =
        window.innerWidth - document.documentElement.clientWidth;
      prevBodyStyles.current = {
        overflow: document.body.style.overflow,
        paddingRight: document.body.style.paddingRight,
      };
      document.body.style.overflow = "hidden";
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }

      return () => {
        document.body.style.overflow = prevBodyStyles.current.overflow;
        document.body.style.paddingRight =
          prevBodyStyles.current.paddingRight;
        prevFocused.current?.focus?.();
      };
    }
  }, [isOpen]);

  // ---- Entrance animation + ScrollTrigger-driven morph ----------------------
  // The width/radius/shadow morph is expressed as a plain scrub tween tied to
  // a ScrollTrigger instance, rather than a manual scroll-event listener +
  // rAF throttle + gsap.quickTo. This has a few concrete advantages:
  //  - ScrollTrigger already batches scroll reads to one per animation frame
  //    internally (via its own rAF ticker), so there's nothing extra to
  //    throttle ourselves.
  //  - `scrub: true` ties the tween's playhead directly to scroll position,
  //    so the interpolation is exact and frame-perfect instead of chasing a
  //    target with quickTo's easing.
  //  - Lifecycle is handled by gsap.context/ctx.revert() below, so the
  //    ScrollTrigger instance (and its scroll listener) is guaranteed to be
  //    torn down whenever the sheet unmounts or re-opens — no manual cleanup
  //    of raw scroll listeners required.
  useEffect(() => {
    if (!isOpen) return;
    closing.current = false;

    const ctx = gsap.context(() => {
      if (!cardRef.current || !backdropRef.current || !scrollerRef.current)
        return;

      if (prefersReducedMotion) {
        gsap.set(backdropRef.current, { opacity: 1 });
        gsap.set(cardRef.current, { y: "0%" });
      } else {
        gsap.fromTo(
          backdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.35, ease: "power2.out" }
        );
        gsap.fromTo(
          cardRef.current,
          { y: "100%" },
          { y: "0%", duration: 0.45, ease: "power3.out" }
        );
      }

      // Scroll-linked morph: 92% -> 100% width, 50px -> 0px radius, over
      // `morphDistance` px of scroll inside the sheet's own scroller.
      // Using the scroller itself as the trigger (rather than the card)
      // means progress tracks raw scrollTop, matching the original design
      // where the morph begins on the very first pixel scrolled.
      gsap.to(cardRef.current, {
        width: "100%",
        borderRadius: "0px 0px 0px 0px",
        ease: "none",
        scrollTrigger: {
          trigger: scrollerRef.current,
          scroller: scrollerRef.current,
          start: "top top",
          end: `+=${morphDistance}`,
          scrub: true,
          onUpdate: (self) => {
            if (cardRef.current) {
              cardRef.current.style.boxShadow =
                self.progress > 0.9
                  ? "none"
                  : "0 -10px 40px rgba(0,0,0,0.25)";
            }
          },
        },
      });

      // The card enters via a transform (translateY) and the scroller's
      // scrollable height depends on the card's post-mount layout, so give
      // ScrollTrigger a beat to measure correctly after first paint.
      requestAnimationFrame(() => ScrollTrigger.refresh());

      // Focus the close button so keyboard/screen-reader users land inside
      // the dialog immediately. `preventScroll` is essential here: the
      // button lives below the 25vh spacer in document flow, so a normal
      // focus() call would make the browser auto-scroll the sheet's
      // scroller to bring it into view — which, since the morph is scrubbed
      // to scrollTop, would jump the card straight to its fully-expanded
      // state the instant the sheet opens.
      closeBtnRef.current?.focus({ preventScroll: true });
    });

    return () => ctx.revert(); // also kills the ScrollTrigger created above
  }, [isOpen, prefersReducedMotion, morphDistance]);

  // ---- Close handling (animated) --------------------------------------------
  const handleClose = useCallback(() => {
    if (closing.current) return;
    closing.current = true;

    if (prefersReducedMotion || !backdropRef.current || !cardRef.current) {
      onClose();
      return;
    }

    gsap.to(backdropRef.current, {
      opacity: 0,
      duration: 0.25,
      ease: "power2.in",
    });
    gsap.to(cardRef.current, {
      y: "100%",
      duration: 0.35,
      ease: "power3.in",
      onComplete: onClose,
    });
  }, [onClose, prefersReducedMotion]);

  // ---- Escape key + basic focus trap ----------------------------------------
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
        return;
      }

      if (e.key === "Tab" && cardRef.current) {
        const focusable = cardRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handleClose]);

  if (!isOpen || typeof document === "undefined") return null;

  const portalTarget = container ?? document.body;

  return createPortal(
    <div
      ref={backdropRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        background: "rgba(0, 0, 0, 0.45)",
        backdropFilter: "blur(8px)",
      }}
    >
      {/* Scrollable container. Plain block flow (not flex) so the card's
          natural content height is never squeezed to fit the viewport. */}
      <div
        ref={scrollerRef}
        style={{
          position: "absolute",
          inset: 0,
          overflowY: "auto",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {/* Top spacer — clicking it closes the sheet, like clicking the
            backdrop. Leaves ~75vh of the page visible behind the card. */}
        <div
          onClick={handleClose}
          style={{
            width: "100%",
            height: "25vh",
            // Custom "circle close button" cursor (white circle outline + ✕),
            // using the SVG base64 data URI. Hotspot centered at 20,20 so the
            // pointer sits in the middle of the circle. Falls back to `auto`.
            cursor:
              "url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdib3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMTkuNSIgc3Ryb2tlPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNMjUgMTVMMTUgMjUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPHBhdGggZD0iTTE1IDE1TDI1IDI1IiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPg==') 20 20, auto",
          }}
          aria-hidden="true"
        />

        <div
          ref={cardRef}
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
          style={{
            width: "95%",
            minHeight: "100vh",
            // Critical fix: without this the flex layout of the scroller
            // (in the previous version) would shrink the card to fit the
            // viewport and clip overflow content. Kept even though the
            // scroller is no longer flex, as a safety net if this card is
            // ever reused inside a flex parent.
            flexShrink: 0,
            marginLeft: "auto",
            marginRight: "auto",
            borderRadius: "50px 50px 0px 0px",
            background: bgColor,
            position: "relative",
            boxShadow: "0 -10px 40px rgba(0,0,0,0.25)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            willChange: "width, border-radius",
          }}
        >
          <button
            ref={closeBtnRef}
            onClick={handleClose}
            aria-label="Close"
            style={{
              position: "absolute",
              top: "24px",
              right: "24px",
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              background: "rgba(0,0,0,0.4)",
              backdropFilter: "blur(4px)",
              color: "#fff",
              border: "none",
              cursor: "pointer",
              zIndex: 50,
              fontSize: "18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "rgba(0,0,0,0.6)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "rgba(0,0,0,0.4)")
            }
          >
            ✕
          </button>

          {headerContent}

          <div style={{ padding: "0 32px 64px", boxSizing: "border-box" }}>
            {children}
          </div>
        </div>
      </div>
    </div>,
    portalTarget
  );
}