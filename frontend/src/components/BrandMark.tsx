const LOGO_SRC = "/brand/soc-vision-logo.jpg";

type BrandMarkProps = {
  /** Full lockup with taglines (login / marketing). */
  large?: boolean;
  /** Compact wordmark for nav bars. */
  compact?: boolean;
  /** Shield-only crop for collapsed sidebars. */
  markOnly?: boolean;
  className?: string;
};

export function BrandMark({
  large = false,
  compact = false,
  markOnly = false,
  className = "",
}: BrandMarkProps) {
  const sizeClass = large ? "brand-large" : compact || markOnly ? "brand-compact" : "";
  return (
    <div
      className={`brand ${sizeClass} ${markOnly ? "brand-mark-only" : ""} ${className}`.trim()}
      aria-label="SOC Vision"
    >
      <img
        className="brand-logo"
        src={LOGO_SRC}
        alt="SOC Vision — AI-Powered Next-Gen SIEM"
        draggable={false}
      />
      <style>{`
        .brand {
          display: inline-flex;
          align-items: center;
          line-height: 0;
        }
        .brand-logo {
          display: block;
          height: 40px;
          width: auto;
          max-width: min(240px, 58vw);
          object-fit: contain;
          object-position: left center;
          user-select: none;
        }
        .brand-compact .brand-logo {
          height: 34px;
          max-width: 168px;
        }
        .brand-large .brand-logo {
          height: auto;
          width: min(100%, 340px);
          max-width: 340px;
        }
        .brand-mark-only {
          width: 36px;
          height: 36px;
          overflow: hidden;
          border-radius: 10px;
          flex-shrink: 0;
          background: #fff;
          border: 1px solid rgba(0, 86, 210, 0.12);
        }
        .brand-mark-only .brand-logo {
          height: 36px;
          width: 120px;
          max-width: none;
          object-fit: cover;
          object-position: 8% center;
          transform: scale(1.35);
          transform-origin: 12% center;
        }
      `}</style>
    </div>
  );
}
