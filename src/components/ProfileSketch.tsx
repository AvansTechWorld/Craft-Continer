
export function ProfileSketch({ kind }: { kind: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (kind) {
    case "cup":
      return (<svg viewBox="0 0 64 64" width="64" height="64" {...common}><path d="M18 14 h28 l-4 36 h-20 z"/><path d="M46 20 q10 0 10 12 q0 12 -10 12"/></svg>);
    case "bowl":
      return (<svg viewBox="0 0 64 64" width="64" height="64" {...common}><path d="M8 28 q24 30 48 0"/><path d="M8 28 h48"/></svg>);
    case "knife":
      return (<svg viewBox="0 0 64 64" width="64" height="64" {...common}><path d="M32 8 l4 40 h-8 z"/><rect x="28" y="48" width="8" height="10"/></svg>);
    case "stick":
      return (<svg viewBox="0 0 64 64" width="64" height="64" {...common}><path d="M32 8 q6 20 -4 50"/><circle cx="32" cy="8" r="4"/></svg>);
    case "utensil":
      return (<svg viewBox="0 0 64 64" width="64" height="64" {...common}><path d="M26 8 v20 q0 6 6 6 v22"/><path d="M38 8 v20"/></svg>);
    case "frame":
      return (<svg viewBox="0 0 64 64" width="64" height="64" {...common}><rect x="10" y="10" width="44" height="44"/><rect x="18" y="18" width="28" height="28"/></svg>);
    case "box":
      return (<svg viewBox="0 0 64 64" width="64" height="64" {...common}><rect x="8" y="20" width="48" height="32"/><path d="M8 20 l8 -8 h48 l-8 8"/><path d="M56 20 v32"/></svg>);
    case "board":
      return (<svg viewBox="0 0 64 64" width="64" height="64" {...common}><rect x="6" y="20" width="52" height="8" rx="2"/></svg>);
    case "animal":
      return (<svg viewBox="0 0 64 64" width="64" height="64" {...common}><circle cx="32" cy="24" r="12"/><path d="M20 36 q12 20 24 0"/></svg>);
    case "top":
      return (<svg viewBox="0 0 64 64" width="64" height="64" {...common}><path d="M32 12 l20 20 h-40 z"/><rect x="30" y="32" width="4" height="20"/></svg>);
    default:
      return (<svg viewBox="0 0 64 64" width="64" height="64" {...common}><rect x="12" y="12" width="40" height="40"/></svg>);
  }
}