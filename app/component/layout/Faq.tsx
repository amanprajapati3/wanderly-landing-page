"use client";

import { useState } from "react";
import { LuPlus } from "react-icons/lu";
import { site, type SectionProps, type WanderlyFaqData } from "@/data";
import SectionBadge from "../common/SectionBadge";
import { revealDelay } from "../common/reveal";
import Image from "next/image";

export default function Faq({
  data = site.faq,
  className = "",
  contentClassName = "",
}: SectionProps<WanderlyFaqData>) {
  const { badge, title, description, image, faqs } = data;
  const [openId, setOpenId] = useState<string | null>(
    () => faqs[0]?.id ?? null,
  );

  return (
    <section id="faq" className={`bg-white  md:pb-14 ${className}`}>
      <div
        className={`mx-auto grid w-full max-w-[1300px] grid-cols-1 gap-8 px-5 sm:px-8 md:grid-cols-2 lg:gap-12 lg:px-12 ${contentClassName}`}
      >
        <div
          data-reveal="left"
          className="flex flex-col text-center lg:text-left"
        >
          <SectionBadge
            label={badge}
            className="justify-center lg:justify-start"
          />
          <h2 className="mt-3 text-3xl font-extrabold text-[#0B1F4B] sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
            {description}
          </p>
          <div className="relative mt-6 min-h-[220px] flex-1 overflow-hidden rounded-2xl">
            <Image
              src={image.src}
              alt={image.alt}
              width={1200}
              height={800}
              sizes="(max-width: 640px) 100vw, 50vw"
              quality={90}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="space-y-3 md:mt-20">
          {faqs.map((f, index) => {
            const isOpen = openId === f.id;
            return (
              <div
                key={f.id}
                data-reveal="right"
                style={revealDelay(index)}
                className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                  isOpen
                    ? "border-orange-300 shadow-md"
                    : "border-slate-200 hover:border-orange-300 hover:shadow-md"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : f.id)}
                  className={`group flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-base font-semibold transition-colors duration-300 ${
                    isOpen
                      ? "bg-orange-500 text-white"
                      : "bg-orange-50 text-[#0B1F4B] hover:bg-orange-100"
                  }`}
                >
                  <span
                    className={`transition-colors ${
                      isOpen ? "text-white" : "group-hover:text-orange-600"
                    }`}
                  >
                    {f.question}
                  </span>
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 bg-white/20 text-white"
                        : "bg-orange-100 text-orange-500 group-hover:bg-orange-500 group-hover:text-white"
                    }`}
                  >
                    <LuPlus className="text-base" />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="bg-white px-4 pb-4 pt-3 text-base leading-relaxed text-slate-600">
                      {f.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
