import { Design } from "../data/projects";

// no router; use hash links
export function DesignCard({ design }: { design: Design }) {
  return (
    <a className="card" href={`#/design/${design.id}`}>
      <div className="card-body">
        <div className="card-title">{design.name}</div>
        <div className="card-tag">{design.tagline}</div>
        <div className="card-meta">
          <span className="badge">{design.skill}</span>
          <span>{design.hours} h</span>
          <span>{design.length} x {design.width} x {design.height} mm</span>
        </div>
      </div>
    </a>
  );
}
