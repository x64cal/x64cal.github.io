// Little stick figure nurse in scrubs, drawn in the site's monitor colors.
export default function Nurse({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 32" aria-hidden="true">
        {/* head */}
        <circle cx="12" cy="5" r="3.6" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
        {/* arms */}
        <path d="M6.2 12.5 L3 19.5 M17.8 12.5 L21 19.5" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
        {/* scrub top with a V-neck */}
        <path d="M7 10.5 L10 9.6 L12 12.6 L14 9.6 L17 10.5 L18.4 13.2 L16.6 14 L16.6 20.5 L7.4 20.5 L7.4 14 L5.6 13.2 Z" fill="var(--cyan)" />
        {/* stethoscope around the neck */}
        <path d="M10 9.9 Q9.2 15 12 16.2 Q14.8 15 14 9.9" fill="none" stroke="var(--bg)" strokeWidth="1" />
        <circle cx="12" cy="16.6" r="1" fill="var(--bg)" />
        {/* scrub pants */}
        <path d="M7.4 20.5 L16.6 20.5 L16.2 30.5 L12.9 30.5 L12 24 L11.1 30.5 L7.8 30.5 Z" fill="var(--cyan)" opacity=".75" />
      </svg>
  );
}
