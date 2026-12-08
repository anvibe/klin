import { useEffect, useState } from "react";

// A small History API router: enough for five page types, with no extra dependency.
const NAVIGATE = "app:navigate";

export function usePath() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener("popstate", update);
    window.addEventListener(NAVIGATE, update);
    return () => {
      window.removeEventListener("popstate", update);
      window.removeEventListener(NAVIGATE, update);
    };
  }, []);
  return path.replace(/\/+$/, "") || "/";
}

export function Link({ href, onClick, children, ...props }) {
  const handleClick = (e) => {
    onClick?.(e);
    // Leave new-tab and other modified clicks to the browser.
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (href !== window.location.pathname) {
      window.history.pushState(null, "", href);
      window.dispatchEvent(new Event(NAVIGATE));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  return (
    <a href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
