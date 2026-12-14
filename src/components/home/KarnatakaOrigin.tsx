"use client";

import React, { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { Play, Pause, Volume2, VolumeX, Maximize2, X, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/kavero-motion/ScrollReveal";

/**
 * The Karnataka Advantage — Atmospheric origin film section + portaled gallery modal
 * matching KAVERO's Dark Espresso brand system.
 */
export function KarnatakaOrigin() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showEstateModal, setShowEstateModal] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && showEstateModal) {
        setShowEstateModal(false);
      }
    };

    if (showEstateModal) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showEstateModal]);

  return (
    <>
      <section
        id="origin"
        aria-labelledby="karnataka-origin-heading"
        className="w-full bg-[#1E120B] text-[#F2E8D7] kavero-section"
      >
        <div className="kavero-container">
          <ScrollReveal variant="photo">
            <div className="relative w-full min-h-[420px] sm:min-h-[480px] lg:min-h-[520px] rounded-2xl overflow-hidden border border-[#4A3022] bg-[#150C07] flex items-center justify-center shadow-luxury group">
              {/* Background Estate Film */}
              <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <video
                  ref={videoRef}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  poster="/videos/kavero-origin-poster.jpg"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-editorial group-hover:scale-[1.03]"
                >
                  <source src="/videos/kavero-origin-video.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E120B]/85 via-[#1E120B]/55 to-[#1E120B]/55 pointer-events-none" />
              </div>

              {/* Centered Editorial Copy */}
              <div className="relative z-10 max-w-2xl mx-auto text-center px-6 sm:px-10 py-14 flex flex-col items-center">
                <span className="text-[11px] uppercase tracking-[0.26em] text-[#C28B5E] font-semibold mb-4">
                  Our Origin · Western Ghats
                </span>

                <h2
                  id="karnataka-origin-heading"
                  className="font-display font-medium text-4xl sm:text-5xl lg:text-6xl leading-[1.03] tracking-[-0.015em] text-[#FAF4E8]"
                >
                  The Karnataka <em className="italic font-normal text-[#C28B5E]">Advantage.</em>
                </h2>

                <p className="mt-5 text-sm sm:text-[15.5px] text-[#E6D9C3] font-light leading-[1.75] max-w-lg">
                  Grown in the misty hills of the Western Ghats, nourished by mineral-rich mountain
                  streams, and handpicked by local coffee farmers—KAVERO brings you the authentic
                  taste of Karnataka&apos;s coffee heritage.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                  <Link
                    href="/our-estates"
                    className="bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3.5 rounded-lg transition-colors inline-flex items-center gap-2 shadow-copper"
                  >
                    <span>Explore Our Estates</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <button
                    onClick={() => setShowEstateModal(true)}
                    type="button"
                    className="bg-[#1E120B]/85 hover:bg-[#2A1A12] border border-[#4A3022] hover:border-[#C28B5E] text-[#F2E8D7] text-xs font-medium uppercase tracking-[0.12em] px-5 py-3.5 rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-[#C28B5E]" />
                    <span>Origin Film &amp; Gallery</span>
                  </button>
                </div>
              </div>

              {/* Film Controls */}
              <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 z-20 flex items-center gap-1.5 bg-[#1E120B]/85 px-3 py-1.5 rounded-lg border border-[#4A3022]">
                <button
                  onClick={togglePlay}
                  type="button"
                  aria-label={isPlaying ? "Pause origin film" : "Play origin film"}
                  className="w-7 h-7 flex items-center justify-center text-[#F2E8D7] hover:text-[#C28B5E] transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                </button>
                <button
                  onClick={toggleMute}
                  type="button"
                  aria-label={isMuted ? "Unmute origin film" : "Mute origin film"}
                  className="w-7 h-7 flex items-center justify-center text-[#F2E8D7] hover:text-[#C28B5E] transition-colors cursor-pointer"
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
                <span className="hidden sm:inline-block text-[10.5px] uppercase tracking-[0.14em] text-[#C7B2A1] pl-2 border-l border-[#4A3022]">
                  Chikmagalur Film
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Portaled Origin Film & Gallery Modal */}
      {showEstateModal &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            onClick={() => setShowEstateModal(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Karnataka Estates Origin Film and Photography Gallery"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#1E120B] text-[#F2E8D7] border border-[#4A3022] rounded-2xl shadow-luxury max-h-[90vh] flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#4A3022] bg-[#24160E]">
                <div>
                  <span className="text-[10.5px] uppercase tracking-[0.2em] text-[#C28B5E] font-semibold block">
                    Karnataka Single-Estate Heritage
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#F2E8D7]">
                    Western Ghats Natural Falls &amp; Handpicked Harvest
                  </h3>
                </div>
                <button
                  onClick={() => setShowEstateModal(false)}
                  type="button"
                  aria-label="Close origin gallery"
                  className="w-9 h-9 rounded-lg border border-[#4A3022] text-[#C7B2A1] hover:text-[#F2E8D7] hover:border-[#C28B5E] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="overflow-y-auto p-6 space-y-6">
                <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-[#4A3022] bg-black">
                  <video
                    ref={modalVideoRef}
                    autoPlay
                    loop
                    controls
                    playsInline
                    poster="/videos/kavero-origin-poster.jpg"
                    className="w-full h-full object-cover"
                  >
                    <source src="/videos/kavero-origin-video.mp4" type="video/mp4" />
                  </video>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <article className="rounded-xl bg-[#2A1A12] border border-[#4A3022] overflow-hidden">
                    <div className="relative w-full aspect-[4/3]">
                      <Image
                        src="/images/origin-waterfall-highres.jpg"
                        alt="Western Ghats waterfall in Karnataka"
                        fill
                        sizes="(max-width: 768px) 100vw, 480px"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5 space-y-1.5">
                      <span className="text-[10.5px] uppercase tracking-[0.16em] text-[#C28B5E]">
                        Pristine Mountain Waters
                      </span>
                      <h4 className="font-display text-2xl text-[#F2E8D7]">
                        Western Ghats Natural Waterfalls
                      </h4>
                      <p className="text-xs sm:text-sm text-[#C7B2A1] font-light leading-relaxed">
                        Monsoon-fed streams nourish mineral-rich volcanic soil shrouded in morning
                        mist at 4,000+ feet.
                      </p>
                    </div>
                  </article>

                  <article className="rounded-xl bg-[#2A1A12] border border-[#4A3022] overflow-hidden">
                    <div className="relative w-full aspect-[4/3]">
                      <Image
                        src="/images/origin-harvest-highres.jpg"
                        alt="Selective handpicking of ripe red coffee cherries in Karnataka"
                        fill
                        sizes="(max-width: 768px) 100vw, 480px"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5 space-y-1.5">
                      <span className="text-[10.5px] uppercase tracking-[0.16em] text-[#C28B5E]">
                        Selective Hand Harvest
                      </span>
                      <h4 className="font-display text-2xl text-[#F2E8D7]">
                        Handpicked by Dedicated Farmers
                      </h4>
                      <p className="text-xs sm:text-sm text-[#C7B2A1] font-light leading-relaxed">
                        Only peak-ripe red cherries are selected by third-generation growers for
                        natural sweetness and aromatic depth.
                      </p>
                    </div>
                  </article>
                </div>

                <div className="flex justify-end pt-2">
                  <Link
                    href="/our-estates"
                    onClick={() => setShowEstateModal(false)}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C28B5E] hover:text-[#F2E8D7]"
                  >
                    <span>Explore Complete Estate Story</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
