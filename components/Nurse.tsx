// Little stick figure nurse in black scrubs, drawn in the site's monitor colors.
export default function Nurse({ className }: { className?: string }) {
  const scrub = "#05090c";
  const edge = "var(--cyan)";
  return (
    <svg className={className} viewBox="0 0 24 36" aria-hidden="true">
      {/* head */}
      <circle cx="12" cy="5" r="3.6" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
      {/* arms */}
      <path d="M6.2 12.6 L3.2 20 M17.8 12.6 L20.8 20" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" />
      {/* scrub pants */}
      <path
        d="M7.5 20.4 L16.5 20.4 L16.1 34.2 L12.9 34.2 L12 25 L11.1 34.2 L7.9 34.2 Z"
        fill={scrub}
        stroke={edge}
        strokeWidth=".7"
        strokeLinejoin="round"
      />
      {/* scrub top with a V-neck and a chest pocket */}
      <path
        d="M7 10.5 L10 9.6 L12 12.6 L14 9.6 L17 10.5 L18.4 13.2 L16.6 14 L16.6 20.6 L7.4 20.6 L7.4 14 L5.6 13.2 Z"
        fill={scrub}
        stroke={edge}
        strokeWidth=".7"
        strokeLinejoin="round"
      />
      <path d="M13.6 15.2 L15.6 15.2 L15.6 17 L13.6 17 Z" fill="none" stroke={edge} strokeWidth=".5" opacity=".8" />
      {/* stethoscope around the neck */}
      <path d="M10 9.9 Q9.2 15 11.4 16.3" fill="none" stroke={edge} strokeWidth=".8" strokeLinecap="round" />
      <path d="M14 9.9 Q14.6 13 13.2 14.6" fill="none" stroke={edge} strokeWidth=".8" strokeLinecap="round" />
      <circle cx="11.6" cy="17" r="1" fill={edge} />
    </svg>
  );
}
