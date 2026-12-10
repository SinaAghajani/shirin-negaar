"use client";

import { useEffect, useState } from "react";

export default function AppSplash() {
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 1800);

    const removeTimer = window.setTimeout(() => {
      setMounted(false);
    }, 2300);

    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      role="status"
      aria-label="شیرین‌نگار"
      className={`fixed inset-0 z-[9999] flex h-[100dvh] w-full items-center justify-center bg-[#FCE7F3] transition-opacity duration-500 ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <img
        src="/images/splash-screen.png"
        alt="شیرین‌نگار"
        className="h-full w-full object-contain"
        draggable={false}
      />
    </div>
  );
}
