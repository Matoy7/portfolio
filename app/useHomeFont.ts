import { useEffect } from "react";

/** While the homepage is on screen, switch its typeface to Jost (see styles/fonts.css: html.home-jost). */
export function useHomeFont() {
  useEffect(() => {
    const el = document.documentElement;
    el.classList.add("home-jost");
    return () => el.classList.remove("home-jost");
  }, []);
}
