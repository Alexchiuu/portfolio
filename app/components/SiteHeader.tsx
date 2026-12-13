"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation, profile } from "../content";

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="border-b border-black bg-white print:hidden">
      <div className="container-page flex flex-col gap-3 py-4 sm:h-16 sm:flex-row sm:items-center sm:justify-between sm:py-0">
        <Link
          href="/"
          className="font-serif text-xl leading-none tracking-tight"
          aria-current={pathname === "/" ? "page" : undefined}
        >
          {profile.name}
        </Link>
        <nav aria-label="Main">
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm sm:gap-x-8">
            {navigation.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="nav-link"
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <a href="#contact" className="nav-link">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
