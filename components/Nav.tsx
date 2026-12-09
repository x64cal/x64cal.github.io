"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/about/", label: "About" },
  { href: "/resume/", label: "Resume" },
  { href: "/projects/", label: "Projects" },
  { href: "/study/", label: "Study" },
  { href: "/learn/", label: "Learn A&P" },
  { href: "/milestones/", label: "Milestones" },
  { href: "/blog/", label: "Notes" },
];

export default function Nav() {
  const path = usePathname() || "/";
  return (
    <nav className="nav" aria-label="Main">
      {links.map((l) => (
        <Link key={l.href} href={l.href} aria-current={path.startsWith(l.href) ? "page" : undefined}>
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
