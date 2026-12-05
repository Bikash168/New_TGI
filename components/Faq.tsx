"use client";

import { useState } from "react";
import { faqs } from "@/lib/content";

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq__list">
      {faqs.map((f, i) => (
        <div className="faq__item" key={f.q}>
          <button className="faq__q" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{f.q}</span><span aria-hidden="true">{open === i ? "−" : "+"}</span>
          </button>
          {open === i && <p className="faq__a" id={`faq-${i}`}>{f.a}</p>}
        </div>
      ))}
    </div>
  );
}
