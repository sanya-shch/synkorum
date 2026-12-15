import Link from "next/link";
import { NAV_LINKS } from "./site-header";

import { LogoMark } from "@/components/logo";

export const SiteFooter = () => (
  <footer className="border-t">
    <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-5 px-4 py-10 sm:px-6 md:flex-row">
      <Link href="/" className="inline-flex items-center gap-x-2.5">
        <LogoMark className="size-8 text-sm" />
        <span className="font-semibold tracking-tight">Synkorum</span>
      </Link>

      <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="hover:text-foreground">
              {link.label}
            </a>
          </li>
        ))}
        <li>
          <Link href="/login" className="hover:text-foreground">
            Log in
          </Link>
        </li>
      </ul>

      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} Synkorum. Built for shared thinking.
      </p>
    </div>
  </footer>
);
