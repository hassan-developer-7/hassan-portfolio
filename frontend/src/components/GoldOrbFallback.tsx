export function GoldOrbFallback() {
  return (
    <div className="absolute inset-5 grid place-items-center rounded-full bg-[radial-gradient(circle,var(--wash),transparent_70%)] text-accent">
      <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" className="w-full max-w-48 opacity-80 motion-safe:animate-float">
        <circle cx="80" cy="80" r="73" strokeDasharray="1 9" opacity=".5" />
        <path d="M80 24 131 53v54l-51 29-51-29V53l51-29Zm0 0 32 56-32 56-32-56 32-56ZM29 53h102M29 107h102M29 53l51 83 51-83M29 107l51-83 51 83" />
      </svg>
    </div>
  );
}
