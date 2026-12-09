import { Design } from "../data/projects";
import { ProfileSketch } from "./ProfileSketch";
import { Drawing } from "./Drawing";

export function DesignPreview({ design }: { design: Design }) {
  if (design.photo) {
    return <img src={design.photo} alt={design.name} className="card-photo" />;
  }
  if (design.sketch) {
    return <div className="card-sketch"><ProfileSketch kind={design.sketch} /></div>;
  }
  if (design.drawing) {
    return <div className="card-drawing"><Drawing spec={design.drawing} /></div>;
  }
  return <div className="card-sketch" />;
}