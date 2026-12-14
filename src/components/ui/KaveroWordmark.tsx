import React from "react";

export function KaveroOrnament({
  className = "w-7 h-5",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 44 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Delicate central coffee bean / botanical bud */}
      <path
        d="M22 4C19.2 7.5 18.6 13.5 22 18.5C25.4 13.5 24.8 7.5 22 4Z"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 6.8C21.1 10.2 22.9 12.8 22 16.2"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Left coffee leaf */}
      <path
        d="M21 19.5C15.8 18.5 11.4 15.2 9.5 10.4C14.6 10.9 18.9 13.9 21 19.5Z"
        stroke={color}
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right coffee leaf */}
      <path
        d="M23 19.5C28.2 18.5 32.6 15.2 34.5 10.4C29.4 10.9 25.1 13.9 23 19.5Z"
        stroke={color}
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Subtle stem */}
      <path
        d="M22 19.5V24"
        stroke={color}
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface KaveroWordmarkProps {
  size?: "sm" | "md" | "lg" | "hero";
  tone?: "espresso" | "cream";
  showOrnament?: boolean;
  showSubtext?: boolean;
  className?: string;
}

export function KaveroWordmark({
  size = "md",
  tone = "espresso",
  showOrnament = false,
  showSubtext = false,
  className = "",
}: KaveroWordmarkProps) {
  const colorClass = tone === "cream" ? "text-[#FFFDF7]" : "text-[#351B16]";
  const subColorClass = tone === "cream" ? "text-[#DCC9B2]" : "text-[#603322]";

  const sizeClasses = {
    sm: "text-lg sm:text-xl tracking-[0.2em]",
    md: "text-[18px] sm:text-[23px] lg:text-[26px] tracking-[0.18em] sm:tracking-[0.22em]",
    lg: "text-3xl sm:text-4xl tracking-[0.22em]",
    hero: "text-5xl sm:text-7xl md:text-8xl tracking-[0.22em]",
  }[size];

  return (
    <span className={`inline-flex flex-col items-center select-none ${colorClass} ${className}`}>
      {showOrnament && (
        <KaveroOrnament
          className={size === "hero" ? "w-11 h-7 sm:w-14 sm:h-9 mb-3" : "w-6 h-4 mb-1"}
        />
      )}
      <span
        className={`font-display font-medium uppercase leading-none pl-[0.18em] sm:pl-[0.22em] ${sizeClasses}`}
      >
        KAVERO
      </span>
      {showSubtext && (
        <span
          className={`font-sans text-[11px] sm:text-xs uppercase tracking-[0.42em] pl-[0.42em] mt-3 font-normal ${subColorClass}`}
        >
          coffee.co
        </span>
      )}
    </span>
  );
}
