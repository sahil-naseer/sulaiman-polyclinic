// Sulaiman Polyclinic emblem matching the clinic's illuminated blue & green signage:
// medical cross inside a protective blue ring cradled by a vibrant emerald leaf.

export function Logo({ className = "size-11", title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id="spLogoBlue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0B3B8C" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="spLogoGreen" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
      </defs>
      <circle cx="200" cy="200" r="184" fill="#FFFFFF" stroke="url(#spLogoBlue)" strokeWidth="18" />
      <circle cx="200" cy="200" r="160" fill="#F0F7FF" />
      {/* Bold Medical Cross */}
      <rect x="172" y="86" width="56" height="190" rx="14" fill="url(#spLogoBlue)" />
      <rect x="105" y="153" width="190" height="56" rx="14" fill="url(#spLogoBlue)" />
      {/* Precision inner highlight */}
      <circle cx="200" cy="181" r="10" fill="#FFFFFF" opacity="0.9" />
      {/* Botanical Emerald Leaf */}
      <path
        d="M118 296 C172 340 272 324 316 242 C264 242 216 262 178 288 C210 264 252 246 298 242 C244 218 162 238 118 296 Z"
        fill="url(#spLogoGreen)"
      />
      <path
        d="M90 256 C122 288 162 296 198 288 C166 270 130 258 90 256 Z"
        fill="#10B981"
        opacity="0.88"
      />
    </svg>
  );
}
