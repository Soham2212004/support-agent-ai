import { useEffect, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { clearToken, getToken } from "../api.js";

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const signedIn = Boolean(getToken());

  const [theme, setTheme] = useState(null);

  // start each page at the top (unless the link points to a section)
  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  // resolve the starting theme: saved choice, else system preference
  useEffect(() => {
    let saved = null;
    try {
      saved = localStorage.getItem("theme");
    } catch {
      /* storage unavailable */
    }
    const preferred =
      saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setTheme(preferred);
  }, []);

  // apply the theme to <html> whenever it changes
  useEffect(() => {
    if (!theme) return;
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  function toggleTheme(e) {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.style.setProperty("--x", `${e.clientX}px`);
    document.documentElement.style.setProperty("--y", `${e.clientY}px`);
    if (document.startViewTransition) {
      document.startViewTransition(() => setTheme(next));
    } else {
      setTheme(next);
    }
  }

  function signOut() {
    clearToken();
    navigate("/");
  }

  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Support Agent AI, home">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
          </span>
          Support Agent AI
        </Link>
        <nav className="nav" aria-label="Main">
          <a href="/#what">What it does</a>
          <a href="/#how">How it works</a>
          <Link to="/pricing">Pricing</Link>
          {signedIn ? (
            <>
              <Link className="nav-keep" to="/dashboard">
                Dashboard
              </Link>
              <button type="button" className="link-button" onClick={signOut}>
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link className="nav-keep" to="/login">
                Sign in
              </Link>
              <Link className="button button-small" to="/register">
                Try our services
              </Link>
            </>
          )}
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            <span className="theme-toggle-icon" aria-hidden="true">
              <span className="icon-sun">☀</span>
              <span className="icon-moon">☾</span>
            </span>
          </button>
        </nav>
      </header>

      <Outlet />

      <footer className="site-footer">
        <span>© 2026 Support Agent AI</span>
        <span>
          <Link to="/status">Status</Link> · <Link to="/terms">Terms</Link> · <Link to="/privacy">Privacy</Link> ·{" "}
          <Link to="/contact">Contact</Link> · <a href="mailto:hello@supportagent.ai">hello@supportagent.ai</a>
        </span>
      </footer>
    </>
  );
}
