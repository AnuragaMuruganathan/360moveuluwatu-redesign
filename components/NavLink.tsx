"use client";
import type { ReactNode } from "react";
import { navClick } from "./Header";

// In-page link that scrolls with the rest of the site's navigation (eased, lands under the header).
export default function NavLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} className={className} onClick={(e) => navClick(e, href)}>
      {children}
    </a>
  );
}
