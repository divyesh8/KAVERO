import Link from "next/link";

interface KaveroLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  href?: string;
  priority?: boolean;
}

const SIZE_STYLES = {
  sm: {
    container: "gap-[1.5px] sm:gap-[2px]",
    emblem: "w-[20px] h-[13px] sm:w-[25px] sm:h-[16px]",
    wordmark:
      "text-[14px] sm:text-[18px] tracking-[0.11em] mr-[-0.11em]",
  },
  md: {
    container: "gap-[2px] sm:gap-[2.5px] lg:gap-[3px]",
    emblem:
      "w-[23px] h-[15px] sm:w-[28px] sm:h-[18px] lg:w-[31px] lg:h-[20px]",
    wordmark:
      "text-[16px] sm:text-[20px] lg:text-[22.5px] tracking-[0.11em] mr-[-0.11em] sm:tracking-[0.115em] sm:mr-[-0.115em] lg:tracking-[0.12em] lg:mr-[-0.12em]",
  },
  lg: {
    container: "gap-[3px] sm:gap-[4px]",
    emblem: "w-[32px] h-[21px] sm:w-[40px] sm:h-[26px]",
    wordmark:
      "text-[23px] sm:text-[29px] tracking-[0.12em] mr-[-0.12em]",
  },
} as const;

/**
 * Symmetrical three-leaf botanical coffee emblem rendered as crisp inline SVG.
 * Uses sculpted even-odd vector paths so outer leaf contours and inner slits
 * mirror the high-contrast stroke modulation of the KAVERO serif wordmark.
 */
function KaveroBotanicalEmblem({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 40 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="geometricPrecision"
      aria-hidden="true"
      focusable="false"
      className={`block shrink-0 ${className}`}
    >
      {/* Central upright coffee leaf / bean */}
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M20 1.1C27.1 5.6 27.6 13.4 20 19.6C12.4 13.4 12.9 5.6 20 1.1ZM20 5.0C22.8 7.8 23.0 13.0 20 15.8C17.0 13.0 17.2 7.8 20 5.0Z"
      />
      {/* Left angled symmetrical leaf */}
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        transform="translate(18.3 24.2) rotate(-58)"
        d="M0 0C7.5 -6.2 6.9 -14.6 0 -19.5C-6.9 -14.6 -7.5 -6.2 0 0ZM0 -3.8C2.95 -6.7 2.75 -12.6 0 -15.6C-2.75 -12.6 -2.95 -6.7 0 -3.8Z"
      />
      {/* Right angled symmetrical leaf (mirrored) */}
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        transform="translate(21.7 24.2) rotate(58)"
        d="M0 0C7.5 -6.2 6.9 -14.6 0 -19.5C-6.9 -14.6 -7.5 -6.2 0 0ZM0 -3.8C2.95 -6.7 2.75 -12.6 0 -15.6C-2.75 -12.6 -2.95 -6.7 0 -3.8Z"
      />
    </svg>
  );
}

/**
 * Pure HTML, CSS, and inline-SVG KAVERO brand identity.
 * Combines the three-leaf Karnataka botanical crown with crisp high-contrast
 * serif typography rendered natively at every screen resolution.
 */
export function KaveroLogo({
  className = "",
  size = "md",
  href = "/",
}: KaveroLogoProps) {
  const styles = SIZE_STYLES[size];

  const brandMark = (
    <span
      className={`inline-flex flex-col items-center justify-center bg-transparent text-[#F2E8D7] select-none ${styles.container} ${className}`}
    >
      <KaveroBotanicalEmblem className={styles.emblem} />
      <span
        aria-hidden={href ? true : undefined}
        className={`block font-logo font-semibold uppercase leading-[0.86] antialiased [font-kerning:normal] [text-rendering:optimizeLegibility] whitespace-nowrap ${styles.wordmark}`}
      >
        KAVERO
      </span>
      {!href && <span className="sr-only"> Coffee</span>}
    </span>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label="KAVERO Coffee Home"
        className="inline-flex items-center justify-center bg-transparent transition-opacity duration-200 hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C28B5E] rounded-sm"
      >
        {brandMark}
      </Link>
    );
  }

  return brandMark;
}
