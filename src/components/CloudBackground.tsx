"use client";

import { useEffect } from "react";

export default function CloudBackground() {
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY || 0;
      const normalized = Math.min(1, y / 800);
      document.documentElement.style.setProperty(
        "--softlanding-scroll",
        normalized.toString()
      );
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="softlanding-cloud softlanding-cloud-1" />
      <div className="softlanding-cloud softlanding-cloud-2" />
      <div className="softlanding-cloud softlanding-cloud-3" />
    </>
  );
}

