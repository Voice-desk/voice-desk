"use client";

import { useEffect, useState } from "react";

export default function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const startedAt = performance.now();

    const hideLoader = () => {
      const remainingTime = Math.max(0, 1400 - (performance.now() - startedAt));
      window.setTimeout(() => {
        window.requestAnimationFrame(() => setVisible(false));
      }, remainingTime);
    };

    if (document.readyState === "complete") {
      hideLoader();
      return;
    }

    window.addEventListener("load", hideLoader, { once: true });
    const fallback = window.setTimeout(hideLoader, 2200);

    return () => {
      window.removeEventListener("load", hideLoader);
      window.clearTimeout(fallback);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="page-loader" role="status" aria-label="Loading Voice Desk AI">
      <div className="page-loader-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <span className="page-loader-label">Voice Desk AI</span>
    </div>
  );
}
