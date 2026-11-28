import React from "react";
import Link from "next/link";

const FOOTER_LINKS = [
  { label: "Support Center", href: "/support" },
  { label: "Invoicing", href: "/invoicing" },
  { label: "Contract", href: "/contract" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ,s", href: "/faqs" },
];

const Footer = () => {
  return (
    <footer className="w-full border-t border-neutral-200 bg-white pt-8 pb-6">
      <div className="mx-auto max-w-7xl px-6">
        {/* Top Row: Brand Logo + Navigation Links */}
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <Link
            href="/"
            className="font-serif text-2xl font-normal tracking-wide text-neutral-800"
          >
            FASCO
          </Link>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
              {FOOTER_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-xs font-normal text-neutral-600 transition hover:text-black"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom Centered Copyright */}
        <p className="mt-10 text-center text-[11px] font-normal text-neutral-500">
          Copyright © 2022 Xpro . All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;