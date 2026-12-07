"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { button, ENQUIRY_URL, Icon } from "./ui";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Our Products" },
  { href: "/import-export", label: "Import & Export" },
  { href: "/contact", label: "Contact Us" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const linkClass = (href: string) =>
    `text-[15px] leading-5 font-semibold tracking-[0.1px] whitespace-nowrap transition-colors hover:text-gold ${
      pathname === href ? "text-gold" : "text-petal"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#cfc3d0]/20 bg-plum">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <Image src="/images/logo.webp" alt="MR BANANA logo" width={48} height={48} />
          <span className="flex flex-col">
            <span className="font-display text-base leading-6 font-bold tracking-[-0.4px] text-white">MR BANANA</span>
            <span className="text-xs leading-4 font-semibold tracking-[0.5px] text-gold">{"Fresh Fruits & Vegetables"}</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={linkClass(link.href)}>
              {link.label}
            </Link>
          ))}
        </nav>

        <Link href={ENQUIRY_URL} className={`${button("gold")} !py-2.5 whitespace-nowrap max-lg:!hidden`}>
          Request a Quote
        </Link>

        <button
          type="button"
          className="flex size-11 items-center justify-center text-white lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className="msym !size-6 !text-2xl !leading-6" aria-hidden="true">
            {open ? "close" : "menu"}
          </span>
        </button>
      </div>

      {open && (
        <nav aria-label="Mobile" className="flex flex-col gap-1 border-t border-petal/20 px-5 py-4 sm:px-8 lg:hidden">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={`${linkClass(link.href)} py-2.5`}>
              {link.label}
            </Link>
          ))}
          <Link href={ENQUIRY_URL} onClick={() => setOpen(false)} className={`${button("gold")} mt-2`}>
            Request a Quote
            <Icon name="arrow_forward" />
          </Link>
        </nav>
      )}
    </header>
  );
}
