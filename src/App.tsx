import React, { useEffect, useState } from "react";
import { designs } from "./data/projects";
import { DesignCard } from "./components/DesignCard";
import { Drawing } from "./components/Drawing";
import { ProfileSketch } from "./components/ProfileSketch";
import UploadCraft from "./pages/UploadCraft";

function useHash() {
  const [hash, setHash] = useState(window.location.hash || "#/");
  useEffect(() => {
    const onHash = () => setHash(window.location.hash || "#/");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return hash;
}

function parseRoute(hash: string): { name: string; param?: string } {
  const h = hash.replace(/^#/, "") || "/";
  const parts = h.split("/").filter(Boolean);
  if (parts.length === 0) return { name: "home" };
  if (parts[0] === "designs") return { name: "designs" };
  if (parts[0] === "design" && parts[1]) return { name: "detail", param: parts[1] };
  if (parts[0] === "guides") return { name: "guides" };
  if (parts[0] === "catalogue") return { name: "catalogue" };
  if (parts[0] === "upload") return { name: "upload" };
  return { name: "home" };
}

export default function App() {
  const hash = useHash();
  const route = parseRoute(hash);
  let content: React.ReactNode = null;
  if (route.name === "home") content = <Home />;
  else if (route.name === "designs") content = <Designs />;
  else if (route.name === "detail") content = <Detail id={route.param!} />;
  else if (route.name === "guides") content = <Guides />;
  else if (route.name === "catalogue") content = <Catalogue />;
  else if (route.name === "upload") content = <Upload />;
  return (
    <div className="app">
      <Nav />
      <main>{content}</main>
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <nav className="nav">
      <a className="brand" href="#/">AvansTechWorld Craft Container</a>
      <div className="nav-links">
        <a href="#/">Home</a>
        <a href="#/designs">Designs</a>
        <a href="#/catalogue">Catalogue</a>
        <a href="#/guides">Guides</a>
        <a href="#/upload">Upload Craft</a>
      </div>
    </nav>
  );
}

function Footer() {
  return <footer className="footer">Woodworking designs and build steps. No prices, no costs.</footer>;
}

function Home() {
  return (
    <div>
      <section className="hero">
        <h1>Woodworking craft designs</h1>
        <p>Browse designs with drawings in mm, parts lists, build steps, tools, finish and safety.</p>
      </section>
      <section className="grid">
        {designs.map((d) => <DesignCard key={d.id} design={d} />)}
      </section>
    </div>
  );
}

function Designs() {
  const [cat, setCat] = useState<string>("All");
  const [skill, setSkill] = useState<string>("All");
  const [search, setSearch] = useState<string>("");
  const [sort, setSort] = useState<string>("name");
  const cats = ["All", "Garden","Furniture","Storage","Kitchen","Carving","Toys","Gifts","Tools","Decor"];
  const skills = ["All", "Beginner", "Intermediate", "Advanced"];
  let filtered = designs;
  if (cat !== "All") filtered = filtered.filter((d) => d.category === cat);
  if (skill !== "All") filtered = filtered.filter((d) => d.skill === skill);
  if (search.trim()) {
    const q = search.toLowerCase();
    filtered = filtered.filter((d) => d.name.toLowerCase().includes(q) || d.tagline.toLowerCase().includes(q));
  }
  filtered = [...filtered].sort((a, b) => {
    if (sort === "name") return a.name.localeCompare(b.name);
    if (sort === "hours") return a.hours - b.hours;
    if (sort === "size") return (a.length*a.width*a.height) - (b.length*b.width*b.height);
    return 0;
  });
  return (
    <div>
      <h2>All designs</h2>
      <div className="filters">
        {cats.map((c) => (
          <button key={c} className={cat === c ? "active" : ""} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="filters">
        {skills.map((s) => (
          <button key={s} className={skill === s ? "active" : ""} onClick={() => setSkill(s)}>{s}</button>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, margin: "12px 0", flexWrap: "wrap" }}>
        <input placeholder="Search designs" value={search} onChange={(e) => setSearch(e.target.value)} style={{ padding: 8, flex: 1, minWidth: 180, border: "1px solid #e0d6c8", borderRadius: 4 }} />
        <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ padding: 8, border: "1px solid #e0d6c8", borderRadius: 4 }}>
          <option value="name">Sort by name</option>
          <option value="hours">Sort by hours</option>
          <option value="size">Sort by size</option>
        </select>
      </div>
      <p style={{ color: "#6b5f52", fontSize: 14 }}>{filtered.length} designs</p>
      <section className="grid">
        {filtered.map((d) => <DesignCard key={d.id} design={d} />)}
      </section>
    </div>
  );
}

function Detail({ id }: { id: string }) {
  const d = designs.find((x) => x.id === id);
  if (!d) return <div>Design not found.</div>;
  return (
    <div className="detail">
      <a href="#/designs">Back to designs</a>
      <h2>{d.name}</h2>
      <p className="tagline">{d.tagline}</p>
      <div className="detail-media">
        {d.photo ? <img src={d.photo} alt={d.name} /> : d.sketch ? <ProfileSketch kind={d.sketch} /> : d.drawing ? <Drawing spec={d.drawing} /> : null}
      </div>
      {d.photo && <p className="photo-note">The photo shows the shape and the finish. Your wood will look different.</p>}
      <div className="meta">
        <span className="badge">{d.skill}</span>
        <span>{d.hours} hours</span>
        <span>{d.length} x {d.width} x {d.height} mm</span>
      </div>
      <p>{d.use}</p>
      {d.uses && d.uses.length > 0 && (
        <>
          <h3>Other uses (multi-purpose)</h3>
          <ul>{d.uses.map((u, i) => <li key={i}>{u}</li>)}</ul>
        </>
      )}
      {d.durability && <p><strong>Long lasting:</strong> {d.durability}</p>}
      {d.efficiency && <p><strong>Build tip:</strong> {d.efficiency}</p>}
      <h3>Materials</h3>
      <ul>{d.materials.map((m, i) => <li key={i}>{m}</li>)}</ul>
      {d.shoppingList && d.shoppingList.length > 0 && (
        <>
          <h3>What to ask for (shopping list)</h3>
          <ul>{d.shoppingList.map((s, i) => <li key={i}>{s}</li>)}</ul>
        </>
      )}
      <h3>Parts list (mm)</h3>
      <table className="cutlist">
        <thead><tr><th>Part</th><th>Qty</th><th>L</th><th>W</th><th>T</th></tr></thead>
        <tbody>
          {d.cutList.map((p, i) => (
            <tr key={i}><td>{p.name}</td><td>{p.qty}</td><td>{p.length}</td><td>{p.width}</td><td>{p.thickness}</td></tr>
          ))}
        </tbody>
      </table>
      <h3>Build steps</h3>
      <ol>{d.steps.map((s, i) => <li key={i}><strong>{s.title}.</strong> {s.body}</li>)}</ol>
      <h3>Tools</h3>
      <ul>{d.tools.map((t, i) => <li key={i}>{t}</li>)}</ul>
      <h3>Finish</h3>
      <ul>{d.finishSteps.map((f, i) => <li key={i}>{f}</li>)}</ul>
      {d.safety && (<><h3>Safety</h3><ul>{d.safety.map((s, i) => <li key={i}>{s}</li>)}</ul></>)}
      {d.care && d.care.length > 0 && (
        <>
          <h3>Care</h3>
          <ul>{d.care.map((c, i) => <li key={i}>{c}</li>)}</ul>
        </>
      )}
    </div>
  );
}

function Guides() {
  return (
    <div className="guides">
      <h2>Guides</h2>
      <section>
        <h3>How to read plans</h3>
        <p>Sizes are in mm. Each design has a parts list and build steps. Read the whole plan before you cut.</p>
        <ul>
          <li>L = length, W = width, T = thickness. All in mm.</li>
          <li>Check the drawing for front and top views.</li>
          <li>Mark parts on the wood before cutting.</li>
        </ul>
      </section>
      <section>
        <h3>Timber guide</h3>
        <p>Choose wood that fits the job. Hardwoods suit cutting boards and tools. Softwoods suit boxes and frames.</p>
        <ul>
          <li>Beech, maple, oak: hard and durable.</li>
          <li>Pine, spruce: light and easy to cut.</li>
          <li>Bamboo and palm: strong and stable.</li>
          <li>Basswood, birch: good for carving.</li>
        </ul>
      </section>
      <section>
        <h3>Build guide</h3>
        <p>Work in this order: read, mark, cut, dry fit, glue, sand, finish.</p>
        <ul>
          <li>Cut all parts first.</li>
          <li>Dry fit before glue.</li>
          <li>Clamp while glue dries.</li>
          <li>Sand from coarse to fine.</li>
          <li>Check before you use it.</li>
        </ul>
      </section>
      <section>
        <h3>Knife work</h3>
        <p>Use a sharp knife. Cut away from your body. Keep hands behind the blade.</p>
        <ul>
          <li>Work with the grain.</li>
          <li>Take small cuts.</li>
          <li>Rest when tired.</li>
          <li>Store knives safely.</li>
        </ul>
      </section>
    </div>
  );
}

function Catalogue() {
  const cats = ["Garden","Furniture","Storage","Kitchen","Carving","Toys","Gifts","Tools","Decor"];
  return (
    <div>
      <h2>Catalogue</h2>
      <p>Browse by category. Each design has a parts list, build steps, tools, finish and safety.</p>
      {cats.map((c) => {
        const list = designs.filter((d) => d.category === c);
        return (
          <section key={c} style={{ marginBottom: 24 }}>
            <h3>{c} ({list.length})</h3>
            <div className="grid">
              {list.map((d) => <DesignCard key={d.id} design={d} />)}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function Upload() {
  return <UploadCraft />;
}
