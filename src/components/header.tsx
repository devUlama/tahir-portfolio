"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Mail, Menu, Moon, Sun, X } from "lucide-react";
import { Signature } from "./actions";
import { profile } from "@/content/profile";

const links = [
  ["home", "Home"], ["projects", "Projects"], ["about", "About"], ["experience", "Experience"],
] as const;

function ThemeSwitch() {
  function toggle() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch { /* Session-only theme. */ }
  }

  return (
    <button type="button" className="icon-button theme" onClick={toggle}>
      <Moon size={21} className="moon" aria-hidden />
      <Sun size={21} className="sun" aria-hidden />
      <span className="sr-only moon">Switch to dark theme</span>
      <span className="sr-only sun">Switch to light theme</span>
    </button>
  );
}

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("home");
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (path !== "/") return;
    const sections = [...links.map(([id]) => id), "contact"].map((id) => document.getElementById(id));
    function track() {
      if (window.scrollY === 0) {
        setSection("home");
        return;
      }
      const active = sections.filter((el) => el && el.getBoundingClientRect().top <= 155).at(-1);
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setSection(atEnd ? "contact" : active?.id || "home");
    }
    const frame = requestAnimationFrame(track);
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, [path]);

  useEffect(() => {
    if (!open) return;
    header.current?.querySelector<HTMLAnchorElement>("nav a")?.focus({ preventScroll: true });
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const current = path === "/" ? section : "projects";
  const close = () => setOpen(false);
  return (
    <header ref={header} className="site-header">
      <div className="shell header-row flex items-center justify-between">
        <Link href="/#home" prefetch={false} aria-label={profile.name + " home"} onClick={close}><Signature /></Link>
        <nav aria-label="Main" id="main-navigation" className={open ? "nav open" : "nav"}>
          {links.map(([id, label]) => (
            <Link key={id} href={"/#" + id} prefetch={false} aria-current={current === id ? "location" : undefined} onClick={close}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center header-actions">
          <ThemeSwitch />
          <a className="button contact-button" href="#contact" onClick={close}>
            <Mail size={17} aria-hidden /> Get in touch
          </a>
          <button type="button" className="icon-button menu-button" ref={menuButton}
            aria-expanded={open} aria-controls="main-navigation"
            aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>
    </header>
  );
}
