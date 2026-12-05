"use client";

import { useEffect, useState } from "react";
import { LuArrowRight } from "react-icons/lu";
import { site, type SectionProps, type WanderlyBannerData } from "@/data";
import SectionBadge from "../common/SectionBadge";
import swipe from "../common/ButtonSwipe.module.css";
import Image from "next/image";


export default function Banner({
  data = site.banner,
  className = "",
  contentClassName = "",
}: SectionProps<WanderlyBannerData>) {
  const slides = data.slides;
  const hasMultipleSlides = slides.length > 1;

  // Clone the first slide at the end to create a seamless infinite loop
  const loopedSlides = hasMultipleSlides ? [...slides, slides[0]] : slides;

  const [activeSlide, setActiveSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);

  const realActiveSlide = slides.length > 0 ? activeSlide % slides.length : 0;

  useEffect(() => {
    if (!hasMultipleSlides) return;

    const intervalId = window.setInterval(() => {
      setIsTransitioning(true);
      setActiveSlide((current) => current + 1);
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, [hasMultipleSlides]);

  const handleTransitionEnd = () => {
    // When we reach the cloned first slide at the end, silently snap back to index 0
    if (activeSlide >= slides.length) {
      setIsTransitioning(false);
      setActiveSlide(0);
    }
  };

  const handleDotClick = (index: number) => {
    setIsTransitioning(true);
    setActiveSlide(index);
  };

  return (
    <section
      id="home"
      aria-label="Featured travel destinations"
      aria-roledescription="carousel"
      className={`relative isolate overflow-hidden ${className}`}
    >
      <div
        onTransitionEnd={handleTransitionEnd}
        className={`flex w-full ${
          isTransitioning
            ? "transition-transform duration-700 ease-in-out"
            : "transition-none"
        }`}
        style={{
          transform: `translateX(-${activeSlide * 100}%)`,
        }}
      >
        {loopedSlides.map((slide, index) => {
          const isCurrent = index === activeSlide;

          return (
            <div
              key={`${slide.titleHighlight}-${index}`}
              aria-hidden={!isCurrent}
              className="relative flex min-h-[460px] w-full shrink-0 items-center sm:min-h-[500px] lg:min-h-[650px]"
            >
              {/* Background Image */}
              <div className="absolute inset-0 -z-20">
                <Image
                  src={slide.bgImage.src}
                  alt={slide.bgImage.alt}
                  width={1920}
                  height={1080}
                  sizes="100vw"
                  priority={index === 0}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  quality={90}
                  className="h-full w-full object-cover object-[65%_center] sm:object-center"
                />
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1F4B]/80 via-[#0B1F4B]/50 to-[#0B1F4B]/25 sm:from-[#0B1F4B]/70 sm:via-[#0B1F4B]/40 sm:to-[#0B1F4B]/20" />

              {/* Content */}
              <div
                className={`mx-auto w-full max-w-[1200px] px-5 pb-24 pt-28 text-center sm:px-8 lg:px-12 lg:pb-28 lg:pt-32 lg:text-left ${contentClassName}`}
              >
                <div className="flex justify-center lg:justify-start">
                  <SectionBadge label={slide.eyebrow} />
                </div>

                <h1 className="mt-3 whitespace-pre-line text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
                  {slide.titlePrefix}
                  <span className="text-orange-500">
                    {slide.titleHighlight}
                  </span>
                  {slide.titleSuffix}
                </h1>

                <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-white sm:max-w-lg sm:text-lg lg:mx-0">
                  {slide.description}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  <a
                    href={data.packagesButtonHref}
                    tabIndex={isCurrent ? 0 : -1}
                    className={`${swipe.btnSwipe} inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition`}
                  >
                    {data.packagesButtonLabel}
                    <LuArrowRight aria-hidden="true" className="text-base" />
                  </a>
                  <a
                    href={data.contactButtonHref}
                    tabIndex={isCurrent ? 0 : -1}
                    className={`${swipe.btnSwipe} inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/10 px-6 py-3 text-sm font-semibold text-white shadow-lg backdrop-blur-sm transition`}
                  >
                    {data.contactButtonLabel}
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {hasMultipleSlides && (
        <div
          className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 sm:bottom-8"
          aria-label="Choose a slide"
        >
          {slides.map((slide, index) => (
            <button
              key={slide.titleHighlight}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === realActiveSlide ? "true" : undefined}
              onClick={() => handleDotClick(index)}
              className={`h-2.5 rounded-full transition-all ${
                index === realActiveSlide
                  ? "w-7 bg-orange-500"
                  : "w-2.5 bg-white/70 hover:bg-white"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
