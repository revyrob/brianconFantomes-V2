import "./App.css";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Footer from "./components/Footer/Footer";
import Carousel from "./components/Carousel/carousel";
import Nav from "./components/Nav/Nav";
import HomePage from "./pages/HomePage/HomePage";
import AudioBookLink from "./components/AudioBookLink/AudioBookLink";
import Dashboard from "./pages/Dashboard/Dashboard";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import ResetPassword from "./pages/ResetPassword/ResetPassword";
import NotFound from "./pages/NotFound/NotFound";
import CookieBanner from "./components/CookieBanner/CookieBanner";
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary";
import { LanguageProvider } from "./Language";

function ScrollToHash() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (!el) return;
    const scroll = () => el.scrollIntoView({ behavior: "smooth" });
    scroll();

    // Images and the map load after the first scroll and push sections down,
    // so re-align while the page settles, unless the visitor takes over.
    // Watch the sections, not body: body's height is fixed to the screen.
    const observer = new ResizeObserver(scroll);
    [...el.parentElement.children].forEach((s) => observer.observe(s));
    const userEvents = ["wheel", "touchstart", "keydown", "pointerdown"];
    const stop = () => {
      observer.disconnect();
      clearTimeout(timer);
      userEvents.forEach((e) => window.removeEventListener(e, stop));
    };
    const timer = setTimeout(stop, 5000);
    userEvents.forEach((e) =>
      window.addEventListener(e, stop, { passive: true }),
    );
    return stop;
  }, [hash]);
  return null;
}

// Keeps the menu and footer when a page crashes, and clears the error when the
// visitor moves to another page
function PageErrorBoundary({ children }) {
  const { pathname } = useLocation();
  return <ErrorBoundary key={pathname}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <ErrorBoundary fullScreen>
      <BrowserRouter>
        <LanguageProvider>
          <div className="bg-gray-900">
            <Nav />
          </div>
          <ScrollToHash />
          <PageErrorBoundary>
            <Routes>
              <Route path="/" element={<HomePage />} />
              {/* Contact is now a homepage section; keep old links working */}
              <Route path="/contact" element={<Navigate to="/#contact" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PageErrorBoundary>
          <Footer />
          <CookieBanner />
        </LanguageProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
