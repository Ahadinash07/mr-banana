"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "./Navbar";
import { ArrowLink, button, EMAIL, EMAIL_URL, ENQUIRY_URL, Icon, Lines, PHONE, PHONE_URL, Svg, text16, WHATSAPP_URL } from "./ui";

export default function Footer() {
  const inner = usePathname() !== "/";

  return (
    <>
      <footer className={`bg-plum pt-14 md:pt-[72px] ${inner ? "pb-24" : "pb-12"}`}>
        <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-5 sm:px-8">
          {inner && (
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-petal/20 bg-plum-deep p-6 sm:p-8 md:flex-row md:items-center">
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-2xl leading-8 font-bold tracking-[-0.25px] text-white sm:text-[28px] sm:leading-9">
                  Looking for Fresh Produce You Can Trust?
                </h2>
                <p className={`${text16} text-petal`}>
                  <Lines
                    text={[
                      "Connect with MR BANANA for quality-focused sourcing, reliable supply, and",
                      "business enquiries.",
                    ]}
                  />
                </p>
              </div>
              <ArrowLink href={ENQUIRY_URL}>Get in Touch</ArrowLink>
            </div>
          )}

          <div className="grid gap-8 border-b border-petal/20 pb-8 sm:grid-cols-2 lg:grid-cols-12">
            <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-5">
              <div className="flex items-center gap-2">
                <Image src="/images/logo.webp" alt="" width={56} height={56} />
                <div>
                  <p className="font-display text-xl leading-7 font-bold text-white">MR BANANA</p>
                  <p className="text-sm leading-5 tracking-[0.15px] text-gold">{"Fresh Fruits & Vegetables Trading LLC"}</p>
                </div>
              </div>
              <p className={`${text16} max-w-96 text-petal`}>
                <Lines text={["Freshness, quality, and reliable supply for", "your business."]} />
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-3">
              <h3 className={`${text16} font-semibold text-white`}>Quick Links</h3>
              <ul className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={`${text16} block text-petal hover:text-gold`}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-4">
              <h3 className={`${text16} font-semibold text-white`}>Contact</h3>
              <ul className="flex flex-col gap-2 text-petal">
                <li className="flex items-center gap-2">
                  <span className="text-gold">
                    <Icon name="call" />
                  </span>
                  <a href={PHONE_URL} className="font-mono text-sm leading-5 font-medium hover:text-gold">
                    {PHONE}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-gold">
                    <Icon name="mail" />
                  </span>
                  <a href={EMAIL_URL} className={`${text16} min-w-0 [overflow-wrap:anywhere] hover:text-gold`}>
                    {EMAIL}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-gold">
                    <Icon name="location_on" />
                  </span>
                  <span className={text16}>Ras Al Khor, Dubai, UAE</span>
                </li>
              </ul>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={`${button("green")} mt-1`}>
                <Icon name="chat" />
                WhatsApp Us
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-2 text-sm leading-5 tracking-[0.15px] text-petal md:flex-row">
            <p>{"© 2026 MR BANANA Fresh Fruits & Vegetables Trading LLC. All rights reserved."}</p>
            <p>Ras Al Khor, Dubai, UAE</p>
          </div>
        </div>
      </footer>

      {inner && (
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="fixed right-4 bottom-4 z-40 flex size-14 items-center justify-center rounded-full bg-[#25d366] shadow-lg transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
        >
          <Svg name="whatsapp-logo" size={32} />
        </a>
      )}
    </>
  );
}
