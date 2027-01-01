export function GoldOrbFallback() {
  return (
    <svg aria-hidden="true" viewBox="-110 -110 220 220" fill="none" stroke="currentColor"
      className="absolute inset-0 size-full text-accent">
      <defs>
        <radialGradient id="orb-light">
          <stop stopColor="currentColor" stopOpacity=".22" />
          <stop offset=".65" stopColor="currentColor" stopOpacity=".09" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle r="90" fill="url(#orb-light)" stroke="none" />
      {[0, 60, 120, 180, 240, 300].map(angle => (
        <g key={angle} transform={`rotate(${angle})`} strokeWidth=".55">
          <path d="M0 0 0-30 26-15Z M0-30 0-58 29-50 26-15 50-29 29-50 0-30" opacity=".85" />
          <path d="M0-58 26-15 29-50 0 0" opacity=".32" />
          <g fill="currentColor" stroke="none" opacity=".65">
            <circle cy="-89" r=".8"/><circle cx="22" cy="-69" r="1"/>
            <circle cx="43" cy="-81" r=".6"/><circle cx="57" cy="-61" r=".7"/>
          </g>
        </g>
      ))}
      {[-34, 34].map(angle => (
        <g key={angle} transform={`rotate(${angle})`}>
          <ellipse rx="84" ry="31" strokeWidth=".8" opacity=".7" />
          <g transform={`translate(${angle < 0 ? 84 : -84} 0)`} fill="currentColor" stroke="none">
            <circle r="6" opacity=".18"/><circle r="2.8"/>
          </g>
        </g>
      ))}
    </svg>
  );
}
