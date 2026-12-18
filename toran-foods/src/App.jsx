import { useEffect, useLayoutEffect, useRef } from "react";
import { Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import { useLenis, useReveals, useGlobalResize, scrollToTop, scrollToEl, leavePage, introDone } from "./lib/motion";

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

/* Page transitions (ERA §4, Barba): a click on an internal link to another
   page first hides the text on screen and fades the page out, then routes.
   The new page fades in and reveals itself (useReveals). Captured before
   React Router's own handler, which skips clicks already prevented. */
function usePageTransitions(scope) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const busy = useRef(false);

  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.("a[href]");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === pathname) return;
      e.preventDefault();
      if (busy.current) return;
      busy.current = true;
      leavePage(scope.current).then(() => {
        busy.current = false;
        navigate(url.pathname + url.search + url.hash);
      });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [navigate, pathname, scope]);
}

export default function App() {
  const { pathname, hash } = useLocation();
  const scope = useRef(null);

  useLenis();
  useGlobalResize();
  usePageTransitions(scope);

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
    let t;
    let live = true;
    // after the preloader (if any) has let go of the scroll
    introDone.then(() => live && (t = setTimeout(() => scrollToEl(hash), 900)));
    return () => {
      live = false;
      clearTimeout(t);
    };
  }, [pathname, hash]);

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Preloader />
      <Nav />
      <div ref={scope} key={pathname} className="page">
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
