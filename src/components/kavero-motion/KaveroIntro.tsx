"use client";

import React, { useEffect, useLayoutEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import {
  KaveroCrownEmblem,
  KAVERO_WAVE_LAYERS,
  OrganicWaveSvg,
} from "./KaveroLandscapeWaves";

const INTRO_SESSION_KEY = "kavero_landscape_intro_seen_v1";
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Choreographed 4-Stage KAVERO Brand Introduction (3.85s synchronized GSAP timeline):
 * - Stage 1 (0.0s–0.5s): Warm Ivory (#F4EFE5) ground + oversized centered Espresso KAVERO wordmark, crown emblem & coffee.co
 * - Stage 2 (0.5s–1.7s): Five handcrafted organic coffee-sand dune SVG layers (#DDA45E -> #C77843 -> #A9562F -> #70391F -> #35180F)
 *                        rising sequentially with genuine staggered vertical & alternating horizontal parallax
 * - Stage 3 (1.7s–2.75s): Full Deep Espresso (#35180F) canvas + centered Warm Cream KAVERO wordmark, crown emblem & coffee.co
 * - Stage 4 (2.75s–3.85s): Smooth organic curved Warm Cream upward wipe revealing the Bold Roast split composition,
 *                          then lifting cleanly to hand full control to the existing Dark Espresso KAVERO homepage.
 */
export function KaveroIntro() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const stage1LogoRef = useRef<HTMLDivElement>(null);
  const waveRefs = useRef<(HTMLDivElement | null)[]>([]);
  const espressoGroundRef = useRef<HTMLDivElement>(null);
  const stage3LogoRef = useRef<HTMLDivElement>(null);
  const stage4VeilRef = useRef<HTMLDivElement>(null);
  const stage4ContentRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      /* ignore storage restrictions */
    }
    document.body.style.overflow = "";
    setActive(false);
  }, []);

  const handleSkip = useCallback(() => {
    if (tlRef.current) {
      tlRef.current.kill();
      tlRef.current = null;
    }
    if (rootRef.current) {
      gsap.to(rootRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: "power2.out",
        onComplete: finishIntro,
      });
    } else {
      finishIntro();
    }
  }, [finishIntro]);

  // Decide synchronously before first client paint whether intro plays on "/"
  useIsomorphicLayoutEffect(() => {
    if (pathname !== "/") return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const forceReplay = params.get("intro") === "1";

    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (!alreadySeen || forceReplay) {
      setActive(true);
    }
  }, [pathname]);

  // Keyboard Escape skip + scroll lock while active
  useEffect(() => {
    if (!active) return;

    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleSkip();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active, handleSkip]);

  // Single synchronized GSAP Master Timeline
  useEffect(() => {
    if (!active || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const waves = waveRefs.current.filter((el): el is HTMLDivElement => Boolean(el));

      // Initial deterministic GPU transform states
      gsap.set(stage1LogoRef.current, { opacity: 0, y: 12, scale: 0.97 });
      gsap.set(espressoGroundRef.current, { opacity: 0 });
      gsap.set(stage3LogoRef.current, { opacity: 0, y: 16, scale: 0.97 });
      // Keep the -10vh organic leading crest fully below the viewport until Stage 4 starts
      gsap.set(stage4VeilRef.current, { yPercent: 114 });
      gsap.set(stage4ContentRef.current, { opacity: 0, y: 24 });

      // Position all 5 organic landscape waves completely below the viewport with alternating x offsets
      const initialX = [-6, 8, -8, 9, -7];
      waves.forEach((wave, idx) => {
        gsap.set(wave, {
          yPercent: 100,
          xPercent: initialX[idx] ?? 0,
        });
      });

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: finishIntro,
      });
      tlRef.current = tl;

      /* ===========================================================
       * STAGE 1 (0.00s – 0.50s): Warm Ivory + Centered Espresso Logo
       * =========================================================== */
      tl.to(
        stage1LogoRef.current,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.42,
          ease: "power3.out",
        },
        0.0
      );

      /* ===========================================================
       * STAGE 2 (0.46s – 1.60s): 5 Organic Coffee Dunes Rising + Parallax
       * Tight staggered cadence so 4–5 layered dunes visibly flow together
       * =========================================================== */
      const waveConfigs = [
        // [startTime, duration, endYPercent, endXPercent, ease]
        { start: 0.46, dur: 0.96, endY: -28, endX: 9, ease: "power2.inOut" },   // #DDA45E Golden Caramel
        { start: 0.56, dur: 0.95, endY: -24, endX: -9, ease: "power2.inOut" },  // #C77843 Warm Terracotta
        { start: 0.67, dur: 0.94, endY: -20, endX: 8, ease: "power2.inOut" },   // #A9562F Burnt Orange-Brown
        { start: 0.78, dur: 0.92, endY: -16, endX: -7, ease: "power2.inOut" },  // #70391F Roasted Coffee Brown
        { start: 0.90, dur: 0.90, endY: -36, endX: 6, ease: "power3.inOut" },   // #35180F Deep Espresso (full viewport sweep)
      ];

      waves.forEach((wave, idx) => {
        const cfg = waveConfigs[idx];
        if (!cfg) return;
        tl.to(
          wave,
          {
            yPercent: cfg.endY,
            xPercent: cfg.endX,
            duration: cfg.dur,
            ease: cfg.ease,
          },
          cfg.start
        );
      });

      // Gently submerge Stage 1 dark logo as the terracotta & burnt-orange dunes wash over it
      tl.to(
        stage1LogoRef.current,
        {
          opacity: 0,
          y: -18,
          scale: 0.96,
          duration: 0.48,
          ease: "power2.in",
        },
        0.84
      );

      /* ===========================================================
       * STAGE 3 (1.55s – 2.75s): Full Espresso Canvas + Warm Cream Logo
       * =========================================================== */
      tl.to(
        espressoGroundRef.current,
        {
          opacity: 1,
          duration: 0.24,
          ease: "power1.out",
        },
        1.56
      );

      tl.to(
        stage3LogoRef.current,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          ease: "power3.out",
        },
        1.62
      );

      // Brief, composed luxury hold before Stage 4 sweeps upward
      tl.to(
        stage3LogoRef.current,
        {
          opacity: 0,
          y: -24,
          duration: 0.34,
          ease: "power2.in",
        },
        2.54
      );

      /* ===========================================================
       * STAGE 4 (2.70s – 3.85s): Organic Warm Cream Upward Wipe -> Bold Roast -> Homepage Handover
       * =========================================================== */
      tl.to(
        stage4VeilRef.current,
        {
          yPercent: 0,
          duration: 0.56,
          ease: "power3.inOut",
        },
        2.68
      );

      tl.to(
        stage4ContentRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.42,
          ease: "power3.out",
        },
        2.9
      );

      // Final upward reveal lifting the intro curtain off the live Dark Espresso KAVERO homepage
      tl.to(
        rootRef.current,
        {
          yPercent: -102,
          duration: 0.52,
          ease: "power3.inOut",
        },
        3.36
      );
    }, rootRef);

    return () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }
      ctx.revert();
    };
  }, [active, finishIntro]);

  if (!active) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="KAVERO Coffee Brand Introduction"
      className="fixed inset-0 z-[120] overflow-hidden select-none bg-[#F4EFE5]"
    >
      {/* STAGE 1: Centered Deep Espresso Logo on Warm Ivory (#F4EFE5) */}
      <div
        ref={stage1LogoRef}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
      >
        <KaveroCrownEmblem
          className="w-12 h-8 sm:w-16 sm:h-10 lg:w-20 lg:h-12 text-[#35180F] mb-3 sm:mb-4"
        />
        <div
          className="font-display font-medium uppercase leading-none text-[#35180F] tracking-[0.18em] pl-[0.18em]"
          style={{ fontSize: "clamp(3.1rem, 12.2vw, 9.5rem)" }}
        >
          KAVERO
        </div>
        <p
          className="font-sans lowercase font-normal text-[#5C311B] tracking-[0.54em] pl-[0.54em] mt-3 sm:mt-5"
          style={{ fontSize: "clamp(0.72rem, 1.35vw, 1.05rem)" }}
        >
          coffee.co
        </p>
      </div>

      {/* STAGE 2: Five Handcrafted Organic Coffee-Sand Dune SVG Layers */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {KAVERO_WAVE_LAYERS.map((layer, idx) => (
          <div
            key={layer.id}
            ref={(el) => {
              waveRefs.current[idx] = el;
            }}
            style={{
              zIndex: layer.zIndex,
              left: "-22.5vw",
              width: "145vw",
              height: idx === 4 ? "172vh" : "158vh",
              top: 0,
              willChange: "transform",
            }}
            className="absolute"
          >
            <OrganicWaveSvg path={layer.path} fill={layer.color} />
          </div>
        ))}
      </div>

      {/* STAGE 3: Full Deep Espresso Canvas (#35180F) + Warm Cream KAVERO Wordmark */}
      <div
        ref={espressoGroundRef}
        className="pointer-events-none absolute inset-0 z-20 bg-[#35180F]"
        aria-hidden="true"
      />
      <div
        ref={stage3LogoRef}
        className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center text-center px-6"
      >
        <KaveroCrownEmblem
          className="w-12 h-8 sm:w-16 sm:h-10 lg:w-20 lg:h-12 text-[#DDA45E] mb-3 sm:mb-4"
        />
        <div
          className="font-display font-medium uppercase leading-none text-[#F2E8D7] tracking-[0.18em] pl-[0.18em]"
          style={{ fontSize: "clamp(3.1rem, 12.2vw, 9.5rem)" }}
        >
          KAVERO
        </div>
        <p
          className="font-sans lowercase font-normal text-[#C7B2A1] tracking-[0.54em] pl-[0.54em] mt-3 sm:mt-5"
          style={{ fontSize: "clamp(0.72rem, 1.35vw, 1.05rem)" }}
        >
          coffee.co
        </p>
      </div>

      {/* STAGE 4: Organic Upward Warm Cream Wipe Revealing Bold Roast Editorial Composition */}
      <div
        ref={stage4VeilRef}
        style={{ willChange: "transform" }}
        className="pointer-events-none absolute inset-0 z-40"
      >
        {/* Curved Organic Leading Crest at Top of Rising Cream Panel */}
        <svg
          viewBox="0 0 1600 140"
          preserveAspectRatio="none"
          className="absolute -top-[10vh] left-0 w-full h-[11vh] block"
          aria-hidden="true"
        >
          <path
            d="M0,118 C320,18 680,12 1040,78 C1280,122 1460,82 1600,36 L1600,140 L0,140 Z"
            fill="#F4EFE5"
          />
        </svg>

        {/* Full-Height Warm Cream Reveal Frame */}
        <div className="w-full h-full bg-[#F4EFE5] text-[#35180F] flex items-center">
          <div
            ref={stage4ContentRef}
            className="w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Left: Bold Roast Serif Typography */}
            <div className="lg:col-span-5 flex flex-col items-start justify-center">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#A9562F] mb-4 sm:mb-6">
                Signature Single-Estate
              </span>
              <div
                className="font-display font-normal leading-[0.92] tracking-[-0.02em] text-[#35180F]"
                style={{ fontSize: "clamp(3.6rem, 8.2vw, 7.25rem)" }}
              >
                <span className="block">Bold</span>
                <em className="block italic font-normal">Roast</em>
              </div>
              <p className="mt-5 sm:mt-7 text-xs sm:text-sm text-[#70391F] font-light max-w-xs leading-relaxed">
                From our Karnataka estates to your everyday morning cup.
              </p>
            </div>

            {/* Right: Large KAVERO Bold Roast Packaging Photograph */}
            <div className="lg:col-span-7 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[520px] aspect-[3/4] max-h-[58vh] lg:max-h-[76vh] bg-[#E5D7C5] overflow-hidden">
                <Image
                  src="/images/kavero-bold-roast.jpg"
                  alt="KAVERO Bold Roast Specialty Coffee Packaging"
                  fill
                  priority
                  sizes="(max-width: 1024px) 80vw, 520px"
                  draggable={false}
                  className="object-cover object-center kavero-nondraggable-image"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Discreet Accessible Skip Control */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-5 right-6 z-50 px-3.5 py-1.5 rounded-md bg-[#35180F]/75 hover:bg-[#35180F] text-[#F2E8D7] text-[10px] uppercase tracking-[0.22em] transition-colors cursor-pointer backdrop-blur-sm"
      >
        Skip
      </button>
    </div>
  );
}
