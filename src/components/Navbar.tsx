import { useState } from "react";
const links = ["Home", "Services", "Projects", "Blogs", "About Me", "Testimonials"];
const id = (l: string) => (l === "About Me" ? "about" : l.toLowerCase());
export function Logo() {
  return (
    <a className="logo" href="#home">
      <svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="13" fill="#FFA10A" /><path d="M9 29V12l11 11 11-11v17" fill="none" stroke="#121212" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" /></svg>
      Melvin<em>.</em>
    </a>
  );
}
export default function Navbar({ onTheme }: { onTheme: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <nav>
      <Logo />
      <div className={"links" + (open ? " open" : "")} onClick={() => setOpen(false)}>
        {links.map((l) => <a key={l} href={"#" + id(l)}>{l}</a>)}
      </div>
      <div className="act">
        <button className="btn" onClick={onTheme} aria-label="Toggle theme">◐</button>
        <a className="btn or" href="#contact">Let’s Talk</a>
        <button className="btn" id="menu" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
      </div>
    </nav>
  );
}
