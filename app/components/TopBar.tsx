"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemePicker from "./ThemePicker";

const links = [
  ["/experience/", "Experience"],
  ["/projects/", "Projects"],
  ["/stack/", "Stack"],
  ["/contact/", "Contact"],
];

export default function TopBar() {
  const path = usePathname().replace(/\/?$/, "/");
  return (
    <header className="bar">
      <div className="wrap">
        <Link className="logo" href="/">
          saurabh.
        </Link>
        <nav className="nav mono" aria-label="Pages">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <ThemePicker />
      </div>
    </header>
  );
}
