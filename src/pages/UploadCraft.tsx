import React, { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

export default function UploadCraft() {
  const createCraft = useMutation(api.crafts.createCraft);
  const generateUploadUrl = useMutation(api.crafts.generateUploadUrl);

  const [name, setName] = useState("");
  const [tagline, setTagline] = useState("");
  const [category, setCategory] = useState("Garden");
  const [skill, setSkill] = useState("Beginner");
  const [hours, setHours] = useState("");
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [use, setUse] = useState("");
  const [materials, setMaterials] = useState("");
  const [cutListText, setCutListText] = useState("");
  const [stepsText, setStepsText] = useState("");
  const [tools, setTools] = useState("");
  const [finishSteps, setFinishSteps] = useState("");
  const [safety, setSafety] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [status, setStatus] = useState<string>("");
  const [error, setError] = useState<string>("");

  const required = [name, tagline, category, skill, hours, length, width, height, use, materials, stepsText, tools, finishSteps];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setStatus("");
    if (required.some((v) => String(v).trim() === "")) {
      setError("Please fill in all required fields.");
      return;
    }
    let photoStorageId: any = undefined;
    try {
      if (photo) {
        const uploadUrl = await generateUploadUrl();
        const res = await fetch(uploadUrl, { method: "POST", headers: { "Content-Type": photo.type }, body: photo });
        const json = await res.json();
        photoStorageId = json.storageId;
      }
      const cutList = cutListText.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
        const parts = l.split(",").map((x) => x.trim());
        return { name: parts[0] || "Part", qty: Number(parts[1]) || 1, length: Number(parts[2]) || 0, width: Number(parts[3]) || 0, thickness: Number(parts[4]) || 0 };
      });
      const steps = stepsText.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
        const [title, ...rest] = l.split(":");
        return { title: title.trim(), body: rest.join(":").trim() || title.trim() };
      });
      await createCraft({
        name, tagline, category, skill,
        hours: Number(hours), length: Number(length), width: Number(width), height: Number(height),
        use,
        materials: materials.split(",").map((x) => x.trim()).filter(Boolean),
        cutList,
        steps,
        tools: tools.split(",").map((x) => x.trim()).filter(Boolean),
        finishSteps: finishSteps.split("\n").map((x) => x.trim()).filter(Boolean),
        safety: safety.split("\n").map((x) => x.trim()).filter(Boolean),
        photoStorageId,
      });
      setStatus("Craft saved. It can now be seen in the list.");
    } catch (err: any) {
      setError(err?.message || "Save failed. Please try again.");
    }
  }

  return (
    <div className="upload">
      <h2>Upload Craft</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>Name<input value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label>Tagline<input value={tagline} onChange={(e) => setTagline(e.target.value)} /></label>
        <label>Category<select value={category} onChange={(e) => setCategory(e.target.value)}>
          {["Garden","Furniture","Storage","Kitchen","Carving","Toys","Gifts","Tools","Decor"].map((c) => <option key={c}>{c}</option>)}
        </select></label>
        <label>Skill<select value={skill} onChange={(e) => setSkill(e.target.value)}>
          {["Beginner","Intermediate","Advanced"].map((s) => <option key={s}>{s}</option>)}
        </select></label>
        <label>Hours<input type="number" value={hours} onChange={(e) => setHours(e.target.value)} /></label>
        <label>Length (mm)<input type="number" value={length} onChange={(e) => setLength(e.target.value)} /></label>
        <label>Width (mm)<input type="number" value={width} onChange={(e) => setWidth(e.target.value)} /></label>
        <label>Height (mm)<input type="number" value={height} onChange={(e) => setHeight(e.target.value)} /></label>
        <label>Use<textarea value={use} onChange={(e) => setUse(e.target.value)} /></label>
        <label>Materials (comma list)<input value={materials} onChange={(e) => setMaterials(e.target.value)} /></label>
        <label>Cut list (one part per line: name,qty,length,width,thickness)<textarea value={cutListText} onChange={(e) => setCutListText(e.target.value)} /></label>
        <label>Steps (one per line: title: body)<textarea value={stepsText} onChange={(e) => setStepsText(e.target.value)} /></label>
        <label>Tools (comma list)<input value={tools} onChange={(e) => setTools(e.target.value)} /></label>
        <label>Finish steps (one per line)<textarea value={finishSteps} onChange={(e) => setFinishSteps(e.target.value)} /></label>
        <label>Safety (one per line)<textarea value={safety} onChange={(e) => setSafety(e.target.value)} /></label>
        <label>Photo<input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files?.[0] || null)} /></label>
        <button type="submit">Save craft</button>
      </form>
      {error && <p className="error">{error}</p>}
      {status && <p className="success">{status}</p>}
    </div>
  );
}