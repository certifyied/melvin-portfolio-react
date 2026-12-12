import { useState } from "react";
import { services } from "../data";
import { useReveal } from "../hooks";
export default function Services() {
  const ref = useReveal<HTMLElement>();
  const [open, setOpen] = useState<Set<number>>(new Set([0]));
  const pick = (i: number) => setOpen(new Set([i]));
  return (
    <section id="services" className="rv" ref={ref}>
      <div className="head">
        <div><span className="label">My Services</span><h2>How I Bring <em>Ideas to Life</em></h2></div>
        <button className="btn" onClick={() => setOpen(new Set(services.map((_, i) => i)))}>View All Services</button>
      </div>
      {services.map((s, i) => (
        <div key={s.name} className={"row" + (open.has(i) ? " on" : "")}>
          <button aria-expanded={open.has(i)} onClick={() => pick(i)}><span>0{i + 1}</span><span>{s.name}</span></button>
          <div className="more"><div><section>
            {s.tags.map((t) => <span key={t} className="chip">{t}</span>)}
            <p>{s.text}</p>
          </section></div></div>
        </div>
      ))}
    </section>
  );
}
