import Photo from "./Photo";
import { bio, bioEnd } from "../data";
import { useReveal } from "../hooks";
export default function About() {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="about" className="two rv" ref={ref}>
      <div className="blob"><i /><Photo><span className="tag t1">Founder</span><span className="tag t2">Investor</span><span className="tag t3">Speaker</span></Photo></div>
      <div>
        <h2>Who is <em>Melvin Thambi?</em></h2>
        <div style={{ display: "grid", gap: 12, margin: "18px 0 24px" }}>
          {bio.map((p) => <p key={p}>{p}</p>)}
          <h3><em>Think Bigger. Build Better. Lead Forward.</em></h3>
          <p>{bioEnd}</p>
        </div>
        <a className="btn or" href="#contact">Connect with me</a>
      </div>
    </section>
  );
}
