/**
 * A band in the manner of imigongo, the geometric relief art of eastern Rwanda:
 * nested chevrons in black, white and ochre. The site's one decorative element.
 */
export function Imigongo({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`h-6 w-full ${className}`}>
      <svg className="h-full w-full" preserveAspectRatio="none">
        <defs>
          <pattern id="imigongo" width="48" height="24" patternUnits="userSpaceOnUse">
            <rect width="48" height="24" fill="#17201A" />
            <path d="M0 24 L12 0 L24 24 L36 0 L48 24" fill="none" stroke="#F2F5F1" strokeWidth="3" />
            <path d="M0 24 L12 6 L24 24 M24 24 L36 6 L48 24" fill="none" stroke="#A86A1F" strokeWidth="3" />
            <path d="M6 24 L12 13 L18 24 M30 24 L36 13 L42 24" fill="#F2F5F1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#imigongo)" />
      </svg>
    </div>
  );
}
