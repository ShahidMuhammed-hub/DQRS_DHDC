interface EditorialGeometricBackdropProps {
  variant: "intro" | "institution";
}

/**
 * Lightweight, edge-weighted Islamic geometric editorial backdrop.
 * Combines restrained warm-gold corner tonal variation, large-scale 8-fold
 * architectural linework (masked cleanly away from the central reading zone),
 * and an archival cotton-paper micro-texture.
 */
export function EditorialGeometricBackdrop({
  variant,
}: EditorialGeometricBackdropProps) {
  const patternId = `dqrs-editorial-khatam-${variant}`;
  const isIntro = variant === "intro";

  // Tile: 280x280, center (140, 140), 8-fold Khatam star (a = 46, R = 65.05)
  // Full 8-fold symmetry at both tile center (140,140) and all four corners (0,0), (280,0), (0,280), (280,280).
  const cornerCenters: Array<[number, number]> = [
    [0, 0],
    [280, 0],
    [0, 280],
    [280, 280],
  ];

  const renderOctagram = (cx: number, cy: number, keyPrefix: string) => {
    const a = 46;
    const r = 65.05;
    const innerR = 32;

    return (
      <g key={keyPrefix}>
        {/* Primary 8-pointed Khatam star (two intersecting rotated squares) */}
        <polygon
          points={`${cx - a},${cy - a} ${cx + a},${cy - a} ${cx + a},${cy + a} ${cx - a},${cy + a}`}
          fill="none"
          stroke="#9A7B3C"
          strokeWidth="0.85"
          strokeOpacity="0.18"
        />
        <polygon
          points={`${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}`}
          fill="none"
          stroke="#9A7B3C"
          strokeWidth="0.85"
          strokeOpacity="0.18"
        />

        {/* Delicate circumscribed & inner architectural drafting circles */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="#7C7365"
          strokeWidth="0.6"
          strokeOpacity="0.11"
        />
        <circle
          cx={cx}
          cy={cy}
          r={innerR}
          fill="none"
          stroke="#9A7B3C"
          strokeWidth="0.55"
          strokeOpacity="0.1"
        />

        {/* Restrained muted-gold pinpoint nodes at star centre & cardinal tips */}
        <circle cx={cx} cy={cy} r="1.4" fill="#B8923A" fillOpacity="0.28" />
        <circle cx={cx} cy={cy - r} r="1.25" fill="#B8923A" fillOpacity="0.24" />
        <circle cx={cx + r} cy={cy} r="1.25" fill="#B8923A" fillOpacity="0.24" />
        <circle cx={cx} cy={cy + r} r="1.25" fill="#B8923A" fillOpacity="0.24" />
        <circle cx={cx - r} cy={cy} r="1.25" fill="#B8923A" fillOpacity="0.24" />
      </g>
    );
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Layer 1: Subtle warm-gold ambient corner tonal variation (no harsh gradients or glows) */}
      <div
        className={
          isIntro
            ? "absolute inset-0 editorial-ambient-intro"
            : "absolute inset-0 editorial-ambient-institution"
        }
      />

      {/* Layer 2: Large-scale 8-fold Islamic geometric linework fading cleanly toward center */}
      <div
        className={`absolute inset-0 opacity-75 sm:opacity-100 ${
          isIntro
            ? "editorial-geo-mask-intro"
            : "editorial-geo-mask-institution"
        }`}
      >
        <svg
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          focusable="false"
        >
          <defs>
            <pattern
              id={patternId}
              width="280"
              height="280"
              patternUnits="userSpaceOnUse"
              patternTransform={isIntro ? undefined : "translate(140 70)"}
            >
              {/* Symmetric architectural lattice bridges connecting adjacent octagrams */}
              <g
                stroke="#7C7365"
                strokeWidth="0.6"
                strokeOpacity="0.12"
                fill="none"
              >
                {/* Cardinal horizontal & vertical bridges between central star and tile edges */}
                <line x1="140" y1="0" x2="140" y2="74.95" />
                <line x1="140" y1="205.05" x2="140" y2="280" />
                <line x1="0" y1="140" x2="74.95" y2="140" />
                <line x1="205.05" y1="140" x2="280" y2="140" />

                {/* Perimeter cardinal bridges between corner stars */}
                <line x1="65.05" y1="0" x2="214.95" y2="0" />
                <line x1="65.05" y1="280" x2="214.95" y2="280" />
                <line x1="0" y1="65.05" x2="0" y2="214.95" />
                <line x1="280" y1="65.05" x2="280" y2="214.95" />

                {/* Diagonal architectural axes linking central star corners to tile corner stars */}
                <line x1="46" y1="46" x2="94" y2="94" />
                <line x1="234" y1="46" x2="186" y2="94" />
                <line x1="46" y1="234" x2="94" y2="186" />
                <line x1="234" y1="234" x2="186" y2="186" />
              </g>

              {/* Central & corner 8-pointed Khatam rosettes */}
              {renderOctagram(140, 140, `${patternId}-center`)}
              {cornerCenters.map(([cx, cy], idx) =>
                renderOctagram(cx, cy, `${patternId}-corner-${idx}`)
              )}
            </pattern>
          </defs>

          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
      </div>

      {/* Layer 3: Faint archival cotton-paper micro-texture */}
      <div className="absolute inset-0 editorial-paper-grain" />
    </div>
  );
}
