"use client";

import type { IconType } from "react-icons";
import { LuMail, LuMapPin, LuPhone } from "react-icons/lu";
import Image from "next/image";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { site, type SectionProps, type WanderlyFooterData } from "@/data";
import { revealDelay } from "../../common/reveal";

// Maps the icon names stored in the JSON to actual components
const iconMap: Record<string, IconType> = {
  LuPhone,
  LuMail,
  LuMapPin,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaXTwitter,
};

export default function Footer({
  data = site.footer,
  className = "",
  contentClassName = "",
}: SectionProps<WanderlyFooterData>) {
  const {
    logo,
    description,
    socials,
    quickLinksTitle,
    quickLinks,
    servicesTitle,
    services,
    contactTitle,
    contacts,
    copyright,
    poweredBy,
  } = data;

  return (
    <footer className={`bg-[#061a45] text-white ${className}`}>
      <div
        className={`mx-auto max-w-[1300px] px-5 pb-10 pt-14 sm:px-8 lg:px-12 ${contentClassName}`}
      >
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr] lg:gap-8">
          {/* Brand */}
          <div data-reveal="up" style={revealDelay(0, 90, 4)}>
            <Image
              src={logo.src}
              alt={logo.alt}
              width={256}
              height={256}
              className="h-16 w-auto sm:h-16"
              quality={100}
              priority
            />
            <p className="mt-4 text-base leading-relaxed text-white/90">
              {description}
            </p>
            <div className="mt-5 flex items-center gap-5">
              {socials.map((s) => {
                const Icon = iconMap[s.icon];
                return (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="text-2xl text-white transition hover:text-orange-500"
                  >
                    {Icon && <Icon />}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div data-reveal="up" style={revealDelay(1, 90, 4)}>
            <h3 className="text-xl font-bold">{quickLinksTitle}</h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={l.href}
                    className="text-base text-white/90 transition hover:text-orange-500"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div data-reveal="up" style={revealDelay(2, 90, 4)}>
            <h3 className="text-xl font-bold">{servicesTitle}</h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((l) => (
                <li key={l.id}>
                  <a
                    href={l.href}
                    className="text-base text-white/90 transition hover:text-orange-500"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div data-reveal="up" style={revealDelay(3, 90, 4)}>
            <h3 className="text-xl font-bold">{contactTitle}</h3>
            <ul className="mt-4 space-y-3.5">
              {contacts.map((c) => {
                const Icon = iconMap[c.icon];
                const href = "href" in c ? c.href : undefined;
                return (
                  <li key={c.id} className="flex items-start gap-3">
                    {Icon && (
                      <Icon className="mt-0.5 shrink-0 text-xl text-orange-600" />
                    )}
                    <div className="text-base text-white/90">
                      {c.lines.map((line) =>
                        href ? (
                          <a
                            key={line}
                            href={href}
                            className="block transition hover:text-orange-500"
                          >
                            {line}
                          </a>
                        ) : (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ),
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-center gap-2 px-5 py-5 text-sm text-white/90 sm:px-8 lg:px-12">
          <p className="text-center">
            {copyright} {poweredBy.prefix}{" "}
            <a
              href={poweredBy.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-orange-400 transition hover:text-orange-300"
            >
              {poweredBy.label}
            </a>
          </p>
          <p className="text-center"></p>
        </div>
      </div>
    </footer>
  );
}
