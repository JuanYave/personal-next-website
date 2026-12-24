"use client";

import { useEffect } from "react";

export default function LegacyAnchor() {
  useEffect(() => {
    function followAnchor() {
      const { pathname, search, hash } = window.location;
      const home = pathname.replace(/\/resume$/, "");
      if (hash === "#casos") {
        window.location.replace(home + search + "#work");
      } else if (pathname === home && ["#sobre-mi", "#experiencia", "#habilidades", "#formacion"].includes(hash)) {
        window.location.replace(pathname + "/resume" + search + hash);
      }
    }
    followAnchor();
    window.addEventListener("hashchange", followAnchor);
    return () => window.removeEventListener("hashchange", followAnchor);
  }, []);
  return null;
}
