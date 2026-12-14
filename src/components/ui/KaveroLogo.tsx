import Image from "next/image";
import Link from "next/link";

interface KaveroLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  href?: string;
  priority?: boolean;
}

/**
 * Original KAVERO brand wordmark with botanical three-bean coffee emblem.
 */
export function KaveroLogo({
  className = "",
  size = "md",
  href = "/",
  priority = false,
}: KaveroLogoProps) {
  const sizeMap = {
    sm: { width: 88, height: 39, cls: "h-7 sm:h-9 w-auto" },
    md: { width: 108, height: 48, cls: "h-7 sm:h-10 lg:h-11 w-auto" },
    lg: { width: 136, height: 60, cls: "h-11 sm:h-14 w-auto" },
  }[size];

  const content = (
    <span className={`inline-flex items-center justify-center select-none ${className}`}>
      <Image
        src="/images/kavero-logo-2x.png"
        alt="KAVERO Coffee"
        width={sizeMap.width}
        height={sizeMap.height}
        priority={priority}
        draggable={false}
        className={`${sizeMap.cls} object-contain kavero-nondraggable-image`}
      />
    </span>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label="KAVERO Coffee Home"
        className="inline-flex items-center justify-center transition-opacity duration-200 hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C28B5E] rounded-sm"
      >
        {content}
      </Link>
    );
  }

  return content;
}
