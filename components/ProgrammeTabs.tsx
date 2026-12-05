"use client";

import { useState } from "react";
import { levels, programmes, type Level } from "@/lib/content";

export default function ProgrammeTabs() {
  const [level, setLevel] = useState<Level>("ug");
  return (
    <>
      <div className="tabs" role="tablist" aria-label="Programme level">
        {levels.map((l) => (
          <button key={l.key} role="tab" id={`tab-${l.key}`} aria-controls="prog-panel" aria-selected={level === l.key} className="tab" onClick={() => setLevel(l.key)}>
            {l.label}
          </button>
        ))}
      </div>
      <div className="prog-grid" role="tabpanel" id="prog-panel" aria-labelledby={`tab-${level}`}>
        {programmes[level].map(([name, inst]) => (
          <div className="prog" key={name}><span>{name}</span><span>{inst}</span></div>
        ))}
      </div>
    </>
  );
}
