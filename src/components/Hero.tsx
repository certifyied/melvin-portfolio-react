import Photo from "./Photo";
import { skills } from "../data";
export default function Hero() {
  return (
    <header className="hero" id="home"><div className="wrap">
      <span className="badge">Beyond Business. Beyond Boundaries.</span>
      <h1>I’m <em>Melvin Thambi</em></h1>
      <p>Founder, CEO, Investor, Career Advisor and Leadership Speaker</p>
      <div className="stage">
        <div className="side">
          <div className="soc">{[["in","LinkedIn"],["GH","GitHub"],["IG","Instagram"],["X","X"]].map(([t,n]) => <a key={n} href="#contact" aria-label={n}>{t}</a>)}</div>
          <div><h3><em>★</em> [Rating]/5</h3><p>from [number] clients</p></div>
        </div>
        <Photo>
          {skills.slice(0, 4).map((s, i) => <span key={s} className={"tag t" + (i + 1)}>{s}</span>)}
          <a className="spin" href="#contact" aria-label="Let’s talk">
            <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="var(--card)" /><path id="c" d="M50 14a36 36 0 1 1-.1 0" fill="none" /><text fontSize="11" fontWeight="600" fill="var(--tx)"><textPath href="#c" textLength="222">LET’S TALK ✦ LET’S TALK ✦</textPath></text></svg>
            <b>↗</b>
          </a>
          <div className="cta"><a className="btn or" href="#projects">Portfolio</a></div>
        </Photo>
        <div className="side r"><div><h3><em>“</em></h3><p>[A short quote from a real client]</p><b>[Client name]</b></div></div>
      </div>
    </div></header>
  );
}
