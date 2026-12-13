"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeProvider, useTheme } from "next-themes";
import { Github, Menu, Moon, Sun, Monitor, Check, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { site, nav } from "@/config/site";

export function Header() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <Toolbar />
    </ThemeProvider>
  );
}
function Toolbar() {
  const path = usePathname();
  const [open, toggle] = useState<"nav" | "theme" | null>(null);
  const ref = useRef<HTMLElement>(null);
  const { theme, setTheme } = useTheme();
  useEffect(() => {
    if (!open) return;
    function close(e: PointerEvent | KeyboardEvent) {
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        ref.current?.querySelector<HTMLButtonElement>("[aria-expanded=true]")?.focus();
      } else if (ref.current?.contains(e.target as Node)) return;
      toggle(null);
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);
  return (
    <header ref={ref} className="mast">
      <div className="wrap flex items-center justify-between relative">
        <Link className="brand flex items-center" href="/" onClick={() => toggle(null)}>
          <svg width="44" height="36" viewBox="0 0 54 38" aria-hidden="true">
            <circle cx="37" cy="9" r="6.5" fill="var(--orange)" />
            <path
              fill="currentColor"
              d="M1 33 20 4l11 17 6-6 16 18-16-10 3 7-11-4-3 5-6-14-2 7-4-1z"
            />
            <path fill="currentColor" d="m6 34 12-7 5 7zm25 0 3-4 14 4z" />
          </svg>
          {site.name}
        </Link>
        <nav className={open === "nav" ? "expanded" : ""} aria-label="主导航" id="mainnav">
          {nav.map(([url, label]) => {
            const active = path === url || (url !== "/" && (path + "/").startsWith(url));
            return (
              <Link
                href={url}
                key={url}
                aria-current={active ? "page" : undefined}
                onClick={() => toggle(null)}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="tools flex items-center">
          <a href={site.github} aria-label="GitHub 主页" target="_blank" rel="noreferrer">
            <Github size={20} />
          </a>
          <span className="divider" />
          <button
            type="button"
            aria-label="切换主题"
            aria-expanded={open === "theme"}
            onClick={() => toggle(open === "theme" ? null : "theme")}
          >
            <Sun className="day" size={22} />
            <Moon className="night" size={20} />
          </button>
          {open === "theme" && (
            <div className="theme-menu">
              {(
                [
                  ["system", "跟随系统", Monitor],
                  ["light", "浅色", Sun],
                  ["dark", "深色", Moon],
                ] as const
              ).map(([value, label, Icon]) => (
                <button
                  aria-pressed={theme === value}
                  key={value}
                  onClick={() => {
                    setTheme(value);
                    toggle(null);
                  }}
                >
                  <Icon size={16} />
                  {label}
                  {theme === value && <Check className="ml-auto" size={15} />}
                </button>
              ))}
            </div>
          )}
          <button
            className="toggle"
            aria-label="导航菜单"
            aria-controls="mainnav"
            aria-expanded={open === "nav"}
            onClick={() => toggle(open === "nav" ? null : "nav")}
          >
            {open === "nav" ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
