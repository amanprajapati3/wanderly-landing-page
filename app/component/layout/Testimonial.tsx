"use client";

import { useEffect, useRef, useState } from "react";
import { FaStar } from "react-icons/fa6";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { site, type SectionProps, type WanderlyTestimonialData } from "@/data";
import SectionBadge from "../common/SectionBadge";
import { iconMap } from "../common/IconMap";
import { revealDelay } from "../common/reveal";
import swipe from "../common/ButtonSwipe.module.css";
import Image from "next/image";

const TOTAL_STARS = 5;
const SWIPE_THRESHOLD = 50; // Minimum px distance to trigger slide change

function Stars() {
  return (
    <div
      className="flex items-center gap-0.5 text-sm text-orange-500"
      aria-label={`${TOTAL_STARS} out of 5`}
    >
      {Array.from({ length: TOTAL_STARS }).map((_, n) => (
        <FaStar key={n} />
      ))}
    </div>
  );
}

export default function Testimonial({
  data = site.testimonial,
  className = "",
  contentClassName = "",
}: SectionProps<WanderlyTestimonialData>) {
  const { badge, title, description, quoteIcon, testimonials } = data;
  const total = testimonials.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  // Touch / Swipe states
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    const updateCount = () => {
      const width = window.innerWidth;
      setVisibleCount(width >= 1024 ? 3 : width >= 768 ? 2 : 1);
    };

    updateCount();
    window.addEventListener("resize", updateCount);
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  const maxIndex = Math.max(0, total - visibleCount);
  const safeActive = Math.min(activeIndex, maxIndex);

  const showPrevious = () => setActiveIndex(Math.max(0, safeActive - 1));
  const showNext = () => setActiveIndex(Math.min(maxIndex, safeActive + 1));
  const goTo = (index: number) => setActiveIndex(Math.min(index, maxIndex));

  // Touch Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;

    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    const diffX = currentX - touchStartX.current;
    const diffY = currentY - touchStartY.current;

    // Only track horizontal drag if horizontal movement exceeds vertical movement
    if (Math.abs(diffX) > Math.abs(diffY)) {
      // Add slight resistance if dragging past first or last slide
      const isAtBoundary =
        (safeActive === 0 && diffX > 0) ||
        (safeActive === maxIndex && diffX < 0);
      setDragOffset(isAtBoundary ? diffX * 0.3 : diffX);
    }
  };

  const handleTouchEnd = () => {
    if (Math.abs(dragOffset) > SWIPE_THRESHOLD) {
      if (dragOffset < 0) {
        showNext();
      } else {
        showPrevious();
      }
    }

    // Reset touch states
    touchStartX.current = null;
    touchStartY.current = null;
    setDragOffset(0);
    setIsDragging(false);
  };

  const QuoteIcon = quoteIcon ? iconMap[quoteIcon] : undefined;

  return (
    <section
      id="testimonials"
      className={`bg-white pb-10 md:pb-14 ${className}`}
    >
      <div
        className={`mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12 ${contentClassName}`}
      >
        <div data-reveal="up" className="relative text-center">
          <SectionBadge label={badge} className="justify-center" />
          <h2 className="mt-2 text-2xl font-extrabold text-[#0B1F4B] sm:text-3xl">
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {description}
          </p>

          {total > 1 && (
            <div className="absolute right-0 top-14 hidden items-center gap-2 lg:flex">
              <button
                type="button"
                aria-label="Show previous testimonial"
                onClick={showPrevious}
                disabled={safeActive === 0}
                className={`${swipe.btnSwipe} flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B1F4B] shadow-sm transition hover:border-orange-500 disabled:cursor-not-allowed disabled:opacity-40`}
              >
                <LuChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Show next testimonial"
                onClick={showNext}
                disabled={safeActive === maxIndex}
                className={`${swipe.btnSwipe} flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B1F4B] shadow-sm transition hover:border-orange-500 disabled:cursor-not-allowed disabled:opacity-40`}
              >
                <LuChevronRight aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Added touch-pan-y and touch event listeners */}
        <div
          className="mt-9 touch-pan-y overflow-hidden select-none"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className={`flex ${
              isDragging
                ? "transition-none"
                : "transition-transform duration-500 ease-out"
            }`}
            style={{
              transform: `translateX(calc(-${
                safeActive * (100 / visibleCount)
              }% + ${dragOffset}px))`,
            }}
          >
            {testimonials.map((t, index) => (
              <div
                key={t.id}
                data-reveal="up"
                className="shrink-0 px-2.5"
                style={{
                  flexBasis: `${100 / visibleCount}%`,
                  ...revealDelay(index),
                }}
              >
                <article className="group relative flex h-full flex-col rounded-2xl border border-transparent bg-slate-50 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-200 hover:bg-white hover:shadow-[0_16px_35px_rgba(11,31,75,0.12)]">
                  {QuoteIcon && (
                    <QuoteIcon
                      aria-hidden="true"
                      className="absolute right-5 top-5 text-4xl text-orange-200 transition-colors duration-300 group-hover:text-orange-300"
                    />
                  )}

                  <div className="flex items-center gap-4 pr-11">
                    {t.photo ? (
                      <Image
                        src={t.photo}
                        alt={t.name}
                        width={128}
                        height={128}
                        sizes="64px"
                        quality={90}
                        draggable={false}
                        className="h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-transparent ring-offset-2 transition-all duration-300 group-hover:scale-105 group-hover:ring-orange-500"
                      />
                    ) : (
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-orange-100 text-xl font-bold text-orange-500 ring-2 ring-transparent ring-offset-2 transition-all duration-300 group-hover:ring-orange-500">
                        {t.name.charAt(0)}
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-[#0B1F4B]">
                        {t.name}
                      </h3>
                      <p className="text-sm text-slate-500">{t.role}</p>
                    </div>
                  </div>

                  <div className="mt-3">
                    <Stars />
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                    “{t.quote}”
                  </p>
                </article>
              </div>
            ))}
          </div>
        </div>

        {maxIndex > 0 && (
          <div
            className="mt-8 flex items-center justify-center gap-2"
            aria-label="Choose a testimonial"
          >
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === safeActive ? "true" : undefined}
                onClick={() => goTo(index)}
                className={`h-2.5 rounded-full transition-all ${
                  index === safeActive
                    ? "w-7 bg-orange-500"
                    : "w-2.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
