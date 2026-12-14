import React from "react";

/**
 * Delicate ornamental crown-like coffee botanical symbol displayed above the KAVERO wordmark.
 */
export function KaveroCrownEmblem({
  className = "w-14 h-9",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 72 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Center upright coffee bean crest */}
      <path
        d="M36 5C31.2 11.4 30.4 21.8 36 30.5C41.6 21.8 40.8 11.4 36 5Z"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 9.5C34.5 14.8 37.5 19.6 36 26.2"
        stroke={color}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Left angled botanical crown petal / coffee leaf */}
      <path
        d="M33.2 31.8C24.2 30.4 16.5 24.4 12.6 15.2C21.8 16.2 29.2 21.8 33.2 31.8Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.2 18.8C22.4 21.6 27.6 25.4 31.4 30.2"
        stroke={color}
        strokeWidth="1.05"
        strokeLinecap="round"
        opacity="0.72"
      />
      {/* Right angled botanical crown petal / coffee leaf */}
      <path
        d="M38.8 31.8C47.8 30.4 55.5 24.4 59.4 15.2C50.2 16.2 42.8 21.8 38.8 31.8Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M54.8 18.8C49.6 21.6 44.4 25.4 40.6 30.2"
        stroke={color}
        strokeWidth="1.05"
        strokeLinecap="round"
        opacity="0.72"
      />
      {/* Subtle crown base flourish */}
      <path
        d="M25 36.8C30.8 34.4 41.2 34.4 47 36.8"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.85"
      />
      <circle cx="36" cy="39.5" r="1.4" fill={color} opacity="0.85" />
    </svg>
  );
}

/**
 * Five handcrafted, non-repeating organic coffee-landscape dune SVG paths.
 * Each path uses an oversized 2400x1200 viewBox so wide horizontal parallax translation
 * never reveals side edges and the solid lower belly cleanly fills 100% of the viewport
 * as each wave sweeps upward.
 */
export interface WaveLayerSpec {
  id: string;
  name: string;
  color: string;
  path: string;
  zIndex: number;
}

export const KAVERO_WAVE_LAYERS: readonly WaveLayerSpec[] = [
  {
    id: "wave-1",
    name: "Golden Caramel",
    color: "#DDA45E",
    zIndex: 11,
    // Broad sweeping left ridge dipping into a long gentle basin and rising softly right
    path: "M0,295 C195,120 410,95 660,210 C920,330 1165,370 1445,235 C1710,108 1975,78 2215,178 C2295,212 2355,235 2400,245 L2400,1200 L0,1200 Z",
  },
  {
    id: "wave-2",
    name: "Warm Terracotta",
    color: "#C77843",
    zIndex: 12,
    // Low left valley sweeping sharply into an asymmetric off-center dome on the right-middle
    path: "M0,330 C240,395 470,350 740,215 C990,90 1245,62 1530,175 C1780,274 2055,342 2400,205 L2400,1200 L0,1200 Z",
  },
  {
    id: "wave-3",
    name: "Burnt Orange-Brown",
    color: "#A9562F",
    zIndex: 13,
    // Flowing organic S-dune with high left-third crest, languid mid-slope, and soft far-right shoulder
    path: "M0,210 C220,135 435,96 685,185 C960,284 1235,392 1555,295 C1835,210 2090,115 2400,192 L2400,1200 L0,1200 Z",
  },
  {
    id: "wave-4",
    name: "Roasted Coffee Brown",
    color: "#70391F",
    zIndex: 14,
    // Deep undulating contour with a sculpted mid-left valley rising to a dramatic sculpted dune right of center
    path: "M0,270 C275,355 555,392 855,265 C1135,148 1395,78 1685,152 C1945,218 2180,315 2400,248 L2400,1200 L0,1200 Z",
  },
  {
    id: "wave-5",
    name: "Deep Espresso",
    color: "#35180F",
    zIndex: 15,
    // Sculpted final deep-espresso crest with irregular twin swells that sweeps all the way past the top edge
    path: "M0,240 C260,145 535,195 815,298 C1095,402 1375,268 1665,155 C1925,54 2175,112 2400,208 L2400,1200 L0,1200 Z",
  },
] as const;

export function OrganicWaveSvg({
  path,
  fill,
  className = "",
}: {
  path: string;
  fill: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 2400 1200"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`block w-full h-full ${className}`}
      aria-hidden="true"
    >
      <path d={path} fill={fill} />
    </svg>
  );
}
