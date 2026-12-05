/** One slow drifting light with film grain on top: the black backdrop of the intro and home page. */
export default function Atmos({ strong = false, className = "" }: { strong?: boolean; className?: string }) {
  return (
    <div aria-hidden className={`atmos pointer-events-none absolute inset-0 overflow-hidden ${strong ? "atmos-strong" : ""} ${className}`}>
      <div className="atmos-glow absolute inset-0">
        <i className="atmos-a" />
      </div>
      <span className="grain" />
    </div>
  );
}
