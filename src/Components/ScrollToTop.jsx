import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // This moves the window back to the very top coordinates
    window.scrollTo(0, 0);
  }, [pathname]); // This runs every time the URL (pathname) changes

  return null;
}
