"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { LuArrowRight, LuMenu, LuX } from "react-icons/lu";
import { useLenis } from "lenis/react";
import { site, type SectionProps, type WanderlyHeaderData } from "@/data";
import swipe from "../../common/ButtonSwipe.module.css";

export default function Navbar({
  data = site.navbar,
  className = "",
  contentClassName = "",
}: SectionProps<WanderlyHeaderData>) {
  const { logo, navItems, ctaLabel, ctaHref } = data;
  const [active, setActive] = useState<string | undefined>(navItems[0]?.id);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lenis = useLenis();

  // Switch the floating header to a full-width sticky bar once scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    if (!href.startsWith("#")) return;
    const target = href === "#" ? 0 : href;
    lenis?.scrollTo(target, { offset: -96, duration: 1.2 });
  };

  // Scroll-spy: highlight the nav item whose section is in view
  useEffect(() => {
    const targets = navItems
      .filter((item) => item.href.startsWith("#") && item.href.length > 1)
      .map((item) => ({ id: item.id, el: document.querySelector(item.href) }))
      .filter((t): t is { id: string; el: Element } => !!t.el);

    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const hit = targets.find((t) => t.el === entry.target);
            if (hit) setActive(hit.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    targets.forEach((t) => observer.observe(t.el));
    return () => observer.disconnect();
  }, [navItems]);

  return (
    <header
      className={`fixed inset-x-0 z-50 transition-all duration-500 ease-out ${
        scrolled ? "top-0 px-0" : "top-3 px-3 sm:px-6"
      } ${className}`}
    >
      <div
        className={`mx-auto bg-white/95 shadow-[0_8px_30px_rgba(11,31,75,0.15)] backdrop-blur transition-all duration-500 ease-out ${
          scrolled ? "max-w-full rounded-none" : "max-w-[1300px] rounded-[2rem]"
        } ${contentClassName}`}
      >
        <div className="flex lg:py-10 py-2 items-center justify-between gap-4 px-4 sm:px-6 lg:h-16 lg:px-8">
          {/* Logo */}
          <a
            href={navItems[0]?.href ?? "#"}
            className="shrink-0"
            onClick={(e) => {
              e.preventDefault();
              scrollTo(navItems[0]?.href ?? "#home");
            }}
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              width={180}
              height={80}
              priority
              className="h-12 w-auto sm:h-14 md:h-16 xl:h-20"
            />
          </a>

          {/* Desktop links */}
          <nav className="hidden items-center gap-6 lg:flex xl:gap-9">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    if (item.href.startsWith("#")) {
                      e.preventDefault();
                      scrollTo(item.href);
                    }
                    setActive(item.id);
                  }}
                  className={`relative py-1 text-sm xl:text-lg font-semibold transition-colors hover:text-orange-500 ${
                    isActive ? "text-[#0B1F4B]" : "text-[#0B1F4B]/90"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-orange-500" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3">
            <a
              href={ctaHref}
              onClick={(e) => {
                if (ctaHref.startsWith("#")) {
                  e.preventDefault();
                  scrollTo(ctaHref);
                }
              }}
              className={`${swipe.btnSwipe} hidden items-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition xl:text-lg sm:inline-flex`}
            >
              {ctaLabel}
              <LuArrowRight className="text-base" />
            </a>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-2xl text-[#0B1F4B] transition hover:bg-orange-50 lg:hidden"
            >
              {open ? <LuX /> : <LuMenu />}
            </button>
          </div>
        </div>

        {/* Mobile / tablet menu */}
        {open && (
          <div className="border-t border-slate-100 px-4 pb-5 pt-3 sm:px-6 lg:hidden">
            <nav className="flex flex-col">
              {navItems.map((item) => {
                const isActive = active === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      if (item.href.startsWith("#")) {
                        e.preventDefault();
                        scrollTo(item.href);
                      }
                      setActive(item.id);
                      setOpen(false);
                    }}
                    className={`rounded-xl px-3 py-3 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-orange-50 text-orange-500"
                        : "text-[#0B1F4B] hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
            <a
              href={ctaHref}
              onClick={(e) => {
                if (ctaHref.startsWith("#")) {
                  e.preventDefault();
                  scrollTo(ctaHref);
                }
                setOpen(false);
              }}
              className={`${swipe.btnSwipe} mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-md transition sm:hidden`}
            >
              {ctaLabel}
              <LuArrowRight className="text-base" />
            </a>
          </div>
        )}
      </div>
    </header>
  );
}