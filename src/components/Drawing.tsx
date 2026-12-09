import { DrawingSpec } from "../data/projects";

export function Drawing({ spec }: { spec: DrawingSpec }) {
  const w = 200;
  const h = 120;
  const legs = spec.legs;
  const rails = spec.rails;
  const slats = spec.slats;
  const topBars = spec.topBars;
  const vertical = spec.verticalSlats ?? false;

  // front view: legs as vertical lines, top bar
  const legXs: number[] = [];
  if (legs > 0) {
    for (let i = 0; i < legs; i++) legXs.push(20 + (w - 40) * (i / Math.max(1, legs - 1)));
  }
  return (
    <div className="drawing">
      <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} fill="none" stroke="currentColor" strokeWidth="2">
        {/* top */}
        {topBars > 0 && <rect x="10" y="10" width={w - 20} height="12" rx="2" />}
        {/* rails */}
        {Array.from({ length: rails }).map((_, i) => (
          <line key={"r" + i} x1="10" y1={22 + i * 8} x2={w - 10} y2={22 + i * 8} />
        ))}
        {/* slats */}
        {Array.from({ length: slats }).map((_, i) => {
          if (vertical) {
            const x = 14 + (w - 28) * (i / Math.max(1, slats - 1));
            return <line key={"s" + i} x1={x} y1="24" x2={x} y2={h - 10} />;
          }
          const y = 24 + (h - 34) * (i / Math.max(1, slats - 1));
          return <line key={"s" + i} x1="10" y1={y} x2={w - 10} y2={y} />;
        })}
        {/* legs */}
        {legXs.map((x, i) => (
          <line key={"l" + i} x1={x} y1="22" x2={x} y2={h - 4} />
        ))}
      </svg>
      <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} fill="none" stroke="currentColor" strokeWidth="2">
        {/* top view */}
        <rect x="10" y="10" width={w - 20} height={h - 20} rx="2" />
        {legs > 0 && legXs.map((x, i) => (
          <circle key={"tl" + i} cx={x} cy={h / 2} r="3" fill="currentColor" />
        ))}
      </svg>
    </div>
  );
}