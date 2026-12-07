/**
 * An illustrative chart of a service's one number over six months: a shape, not real data. `down` for numbers that should fall (cost per enquiry).
 */
export default function KpiChart({ label, down }: { label: string; down?: boolean }) {
  const up = [18, 26, 24, 38, 47, 62];
  const pts = (down ? up.map((v) => 80 - v) : up).map((v, i) => [i * 60, 90 - v] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ");
  const area = `${line} L300,100 L0,100 Z`;
  const months = ["M1", "M2", "M3", "M4", "M5", "M6"];

  return (
    <div className="rounded-[24px] bg-card p-5 ring-1 ring-rule md:p-7">
      <div className="flex items-start justify-between gap-4">
        <span>
          <span className="block text-[13px] text-muted">The one number you watch</span>
          <span className="mt-1 block text-[20px] font-medium tracking-tight md:text-[24px]">{label}</span>
        </span>
      </div>
      <svg viewBox="-6 -6 312 112" className="mt-6 h-[170px] w-full overflow-visible md:h-[200px]" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="kpi-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#d4ff3f" stopOpacity=".28" />
            <stop offset="1" stopColor="#d4ff3f" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 33, 66, 100].map((y) => (
          <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="white" strokeOpacity=".07" vectorEffect="non-scaling-stroke" />
        ))}
        <path d={area} fill="url(#kpi-fill)" />
        <path d={line} fill="none" stroke="#d4ff3f" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      </svg>
      <div className="mt-2 flex justify-between text-[11px] text-white/35">
        {months.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </div>
  );
}
