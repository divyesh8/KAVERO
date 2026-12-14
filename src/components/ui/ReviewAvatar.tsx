import React from "react";

interface ReviewAvatarProps {
  name: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function ReviewAvatar({ name, className = "", size = "md" }: ReviewAvatarProps) {
  const trimmed = (name || "").trim();
  const initial = trimmed ? trimmed.charAt(0).toUpperCase() : "K";

  const sizeClass = {
    sm: "w-9 h-9 text-base",
    md: "w-11 h-11 text-xl",
    lg: "w-14 h-14 text-2xl",
  }[size];

  return (
    <div
      role="img"
      aria-label={`Avatar for ${trimmed || "Customer"}`}
      className={`rounded-full border border-[#A96C40]/70 bg-[#1E120B] text-[#C28B5E] font-display font-medium flex items-center justify-center shrink-0 select-none ${sizeClass} ${className}`}
    >
      <span className="leading-none">{initial}</span>
    </div>
  );
}
