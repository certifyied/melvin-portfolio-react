
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar, { Logo } from "./components/Navbar";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Services from "./components/Services";
import About from "./components/About";
import SectionBridge from "./components/SectionBridge";
import {
  Ventures,
  Blogs,
  Testimonials,
} from "./components/Cards";
import Contact from "./components/Contact";
import BlogArticle from "./components/BlogArticle";

function HomePage({
  theme,
  setTheme,
}: {
  theme: "dark" | "light";
  setTheme: React.Dispatch<React.SetStateAction<"dark" | "light">>;
}) {
  return (
    <>
      <Navbar
        onTheme={() =>
          setTheme(theme === "dark" ? "light" : "dark")
        }
      />

      <Hero />
      <Ticker />

      <main className="wrap">
        <Services />
        <About />
        <SectionBridge />
        <Ventures />
        <Blogs />
        <Testimonials />
        <Contact />
      </main>

      <footer>
        <div className="wrap">
          <Logo />
          <span className="mu">© 2026 Melvin Thambi</span>
          <a href="#home">Back to top</a>
        </div>
      </footer>
    </>
  );
}

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              theme={theme}
              setTheme={setTheme}
            />
          }
        />

        <Route
          path="/blog/:slug"
          element={<BlogArticle />}
        />
      </Routes>
    </BrowserRouter>
  );
}
