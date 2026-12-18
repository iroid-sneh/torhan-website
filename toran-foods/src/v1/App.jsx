import { useEffect, useLayoutEffect, useRef } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import { useLenis, useReveals, useGlobalResize, scrollToTop, scrollToEl } from "./lib/motion";

import Home from "./pages/Home";
import About from "./pages/About";
import Restaurants from "./pages/Restaurants";
import Enaraa from "./pages/Enaraa";
import Catering from "./pages/Catering";
import Contact from "./pages/Contact";
import Reserve from "./pages/Reserve";
import Feedback from "./pages/Feedback";
import Careers from "./pages/Careers";
import NotFound from "./pages/NotFound";

const titles = {
  "/": "Toran Foods LLP - Restaurants, Catering & Hospitality",
  "/about": "About - Toran Foods",
  "/restaurants": "Restaurant Chains - Toran Foods",
  "/restaurants/enaraa": "Enaraa Restaurant - Toran Foods",
  "/catering": "Catering - Toran Foods",
  "/contact": "Contact - Toran Foods",
  "/reserve": "Reserve a Table - Toran Foods",
  "/feedback": "Leave Feedback - Toran Foods",
  "/careers": "Careers - Toran Foods",
};

export default function App() {
  const { pathname, hash } = useLocation();
  const scope = useRef(null);

  useLenis();
  useGlobalResize();

  // new page → jump to top before paint, then title
  useLayoutEffect(() => {
    scrollToTop();
    document.title = titles[pathname] || "Page not found - Toran Foods";
    // Toran Foods colours everywhere; the full Enaraa palette only on its page
    document.documentElement.dataset.brand = pathname.startsWith("/restaurants/enaraa") ? "enaraa" : "toran";
  }, [pathname]);

  useReveals(scope, pathname);

  // deep links like /restaurants/enaraa#events
  useEffect(() => {
    if (!hash) return;
    const t = setTimeout(() => scrollToEl(hash), 450);
    return () => clearTimeout(t);
  }, [pathname, hash]);

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <div ref={scope} key={pathname}>
        <main id="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/restaurants" element={<Restaurants />} />
            <Route path="/restaurants/enaraa" element={<Enaraa />} />
            {/* old spelling from the first draft */}
            <Route path="/restaurants/inara" element={<Navigate to="/restaurants/enaraa" replace />} />
            <Route path="/catering" element={<Catering />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/reserve" element={<Reserve />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  );
}
