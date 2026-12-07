export default function CoralDivider() {
  return (
    <div className="home-section-divider geometric-shards" aria-hidden="true">
      <svg viewBox="0 0 1440 140" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="1440,0 0,140 1440,140" fill="rgba(239, 91, 60, 0.12)" />
        <polygon points="1440,40 0,100 0,140 1440,140" fill="rgba(239, 91, 60, 0.28)" />
        <polygon points="0,50 1440,110 1440,140 0,140" fill="rgba(239, 91, 60, 0.55)" />
        <polygon points="0,90 1440,130 1440,140 0,140" fill="var(--home-route-coral)" />
      </svg>
    </div>
  );
}
