"use client";

import { useEffect, useMemo, useRef, useState, type TouchEvent } from "react";
import { site, type SectionProps, type WanderlyDestinationsData } from "@/data";
import { iconMap } from "../common/IconMap";
import SectionBadge from "../common/SectionBadge";
import { revealDelay } from "../common/reveal";
import Image from "next/image";

export default function Destinations({
  data = site.destinations,
  className = "",
  contentClassName = "",
}: SectionProps<WanderlyDestinationsData>) {
  const { badge, title, description, destinations } = data;
  const [cardsPerSlide, setCardsPerSlide] = useState(1);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const slides = useMemo(() => {
    const result: (typeof destinations)[] = [];
    for (let index = 0; index < destinations.length; index += cardsPerSlide) {
      result.push(destinations.slice(index, index + cardsPerSlide));
    }
    return result;
  }, [cardsPerSlide, destinations]);
  const currentSlide = Math.min(activeSlide, slides.length - 1);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
    setIsPaused(true);
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX;
    touchStartX.current = null;

    if (startX !== null && endX !== undefined && Math.abs(startX - endX) > 40) {
      setActiveSlide(
        (current) =>
          (current + (startX > endX ? 1 : slides.length - 1)) % slides.length,
      );
    }

    setIsPaused(false);
  };

  useEffect(() => {
    const updateCardsPerSlide = () => {
      const count =
        window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
      setCardsPerSlide(count);
    };

    updateCardsPerSlide();
    window.addEventListener("resize", updateCardsPerSlide);
    return () => window.removeEventListener("resize", updateCardsPerSlide);
  }, []);

  useEffect(() => {
    if (
      slides.length < 2 ||
      isPaused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [isPaused, slides.length]);

  return (
    <section
      id="destinations"
      className={`bg-white pb-8 md:pb-12 ${className}`}
    >
      <div
        className={`mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12 ${contentClassName}`}
      >
        <div data-reveal="up" className="text-center">
          <SectionBadge label={badge} both className="justify-center" />
          <h2 className="mt-2 text-2xl font-extrabold text-[#0B1F4B] sm:text-3xl">
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {description}
          </p>
        </div>

        <div
          className="mt-8 touch-pan-y overflow-x-clip "
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => {
            touchStartX.current = null;
            setIsPaused(false);
          }}
        >
          <div
            className="flex min-w-0 transition-transform duration-700 ease-in-out motion-reduce:transition-none"
            style={{
              width: `${slides.length * 100}%`,
              transform: `translateX(-${currentSlide * (100 / slides.length)}%)`,
            }}
          >
            {slides.map((slide, slideIndex) => (
              <div
                key={slide[0]?.id ?? slideIndex}
                role="group"
                aria-roledescription="slide"
                aria-hidden={slideIndex !== currentSlide}
                aria-label={`Slide ${slideIndex + 1} of ${slides.length}`}
                className="grid min-w-0 grid-cols-1 gap-5 px-3 py-3 sm:grid-cols-2 lg:grid-cols-3"
                style={{ flex: `0 0 ${100 / slides.length}%` }}
              >
                {slide.map((destination, index) => {
                  const Icon = iconMap[destination.icon];
                  return (
                    <article
                      key={destination.id}
                      data-reveal="up"
                      style={revealDelay(index)}
                      className="group relative aspect-[8/9] overflow-hidden rounded-2xl shadow-md transition duration-500 ease-out hover:z-10 hover:-translate-y-2 hover:rotate-[-1deg] hover:scale-[1.03] hover:shadow-[0_24px_50px_rgba(11,31,75,0.28)]"
                    >
                      <Image
                        src={destination.image.src}
                        alt={destination.image.alt}
                        width={800}
                        height={900}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        quality={90}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/85 transition-colors duration-500 group-hover:from-[#0B1F4B]/35 group-hover:to-[#0B1F4B]/90" />

                      <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-sm font-bold text-[#0B1F4B] shadow-md backdrop-blur-sm">
                        {Icon && (
                          <Icon
                            aria-hidden="true"
                            className="text-orange-500"
                          />
                        )}
                        {destination.name}
                      </div>

                      <div className="absolute inset-x-0 bottom-0 p-5 pt-16">
                        <h3 className="mb-2 w-fit max-w-full rounded-md bg-orange-500/90 px-2.5 py-1 text-lg font-bold leading-tight text-white shadow-sm sm:text-xl">
                          {destination.title}
                        </h3>
                        <p className="max-w-[280px] text-sm font-medium leading-5 text-white">
                          {destination.description}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {slides.length > 1 && (
          <div
            className="mt-6 flex justify-center gap-2.5"
            aria-label="Destination slides"
          >
            {slides.map((slide, index) => (
              <button
                key={slide[0]?.id ?? index}
                type="button"
                aria-label={`Show destination slide ${index + 1}`}
                aria-current={index === currentSlide ? "true" : undefined}
                onClick={() => setActiveSlide(index)}
                className={`h-2.5 rounded-full transition-all ${
                  index === currentSlide
                    ? "w-8 bg-orange-500"
                    : "w-2.5 bg-slate-300 hover:bg-orange-300"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
