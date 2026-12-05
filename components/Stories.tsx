"use client";

import { useState } from "react";
import { stories } from "@/lib/content";
import { IconLeft, IconRight } from "./Icons";

export default function Stories() {
  const [start, setStart] = useState(0);
  const n = stories.length;
  const shown = [0, 1, 2].map((k) => stories[(start + k) % n]);
  return (
    <>
      <div className="stories__head">
        <div className="section-head">
          <h2>Student success stories</h2>
          <p>Tridentians placed across IT, core engineering, banking, consulting and research.</p>
        </div>
        <div className="arrows">
          <button className="arrow" aria-label="Previous story" onClick={() => setStart((start + n - 1) % n)}><IconLeft /></button>
          <button className="arrow arrow--solid" aria-label="Next story" onClick={() => setStart((start + 1) % n)}><IconRight /></button>
        </div>
      </div>
      <div className="grid" aria-live="polite">
        {shown.map((s, i) => (
          <article className="card" key={`${start}-${i}`}>
            <div className="story__who">
              <div className="avatar">{s.photo ? <img src={s.photo} alt="" /> : "Photo"}</div>
              <div><strong>{s.name}</strong><span>{s.programme}</span></div>
            </div>
            <div className="pills"><span className="pill">{s.pkg}</span><span className="pill pill--soft">{s.company}</span></div>
            <p>{s.quote}</p>
          </article>
        ))}
      </div>
    </>
  );
}
