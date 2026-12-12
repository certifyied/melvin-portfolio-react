import { useEffect, useState } from "react";
import Navbar, { Logo } from "./components/Navbar";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Services from "./components/Services";
import About from "./components/About";
import { Ventures, Blogs, Testimonials } from "./components/Cards";
import Contact from "./components/Contact";
export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  return (
    <>
      <Navbar onTheme={() => setTheme(theme === "dark" ? "light" : "dark")} />
      <Hero />
      <Ticker />
      <main className="wrap">
        <Services /><About /><Ventures /><Blogs /><Testimonials /><Contact />
      </main>
      <footer><div className="wrap"><Logo /><span className="mu">© 2026 Melvin Thambi</span><a href="#home">Back to top</a></div></footer>
    </>
  );
}
