"use client";

import { useEffect, useSyncExternalStore } from "react";
import { THEME_KEY, themes } from "@/data/themes";

const root = () => document.documentElement;
// A saved theme that no longer exists falls back to the default.
const read = () => (themes.find((t) => t.id === root().dataset.theme) ?? themes[0]).id;

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(root(), { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

export default function ThemePicker() {
  const current = useSyncExternalStore(subscribe, read, () => themes[0].id);

  useEffect(() => {
    const bg = themes.find((t) => t.id === current)?.bg;
    if (bg) document.querySelector('meta[name="theme-color"]')?.setAttribute("content", bg);
  }, [current]);

  const pick = (id: string) => {
    root().dataset.theme = id;
    try {
      localStorage.setItem(THEME_KEY, id);
    } catch {}
  };

  return (
    <div className="themes" role="group" aria-label="Colour theme">
      {themes.map((t) => (
        <button
          key={t.id}
          type="button"
          title={t.label}
          aria-label={`${t.label} theme`}
          aria-pressed={current === t.id}
          onClick={() => pick(t.id)}
        >
          <i style={{ background: `linear-gradient(135deg, ${t.bg} 50%, ${t.art} 50%)` }} />
        </button>
      ))}
    </div>
  );
}
