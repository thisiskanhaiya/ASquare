export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="9" fill="#111827" stroke="rgba(148,163,184,0.25)" />
      <path d="M11 28 18.5 11h3L29 28" stroke="#F8FAFC" strokeWidth="2" fill="none" strokeLinejoin="round" />
      <path d="M14.5 21.5h11" stroke="#14B8A6" strokeWidth="2" />
      <rect x="26.5" y="8.5" width="5" height="5" rx="1" fill="#3B82F6" />
    </svg>
  );
}
