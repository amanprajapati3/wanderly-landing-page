import { LuArrowRight, LuCalendarDays, LuMapPin } from "react-icons/lu";
import { FaStar } from "react-icons/fa6";
import { site, type SectionProps, type WanderlyPackagesData } from "@/data";
import SectionBadge from "../common/SectionBadge";
import { revealDelay } from "../common/reveal";
import swipe from "../common/ButtonSwipe.module.css";
import Image from "next/image";

export default function Packages({
  data = site.packages,
  className = "",
  contentClassName = "",
}: SectionProps<WanderlyPackagesData>) {
  const { badge, title, description, ctaLabel, ctaHref, packages } = data;

  return (
    <section id="packages" className={`bg-white pb-8 md:pb-12 ${className}`}>
      <div
        className={`mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12 ${contentClassName}`}
      >
        <div data-reveal="up" className="text-center">
          <SectionBadge label={badge} className="justify-center" />
          <h2 className="mt-2 text-2xl font-extrabold text-[#0B1F4B] sm:text-3xl">
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {description}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((p, index) => (
            <article
              key={p.id}
              data-reveal="up"
              style={revealDelay(index)}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_5px_25px_rgba(11,31,75,0.06)] transition-all duration-500 hover:-translate-y-2 hover:border-orange-200 hover:shadow-[0_20px_45px_rgba(11,31,75,0.14)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  width={1200}
                  height={750}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  quality={90}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071B40]/70 via-transparent to-[#071B40]/10 opacity-80" />

                <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full border border-white/30 bg-white/95 px-3 py-1.5 text-xs font-bold text-[#0B1F4B] shadow-sm backdrop-blur-md">
                  <LuCalendarDays className="text-orange-500" />
                  {p.duration}
                </div>

                <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#0B1F4B] shadow-sm backdrop-blur-md">
                  <FaStar className="text-orange-500" />
                  {p.rating}
                </div>

                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-sm font-semibold text-white">
                  <LuMapPin className="text-orange-400" />
                  {p.location}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-5">
                <h3 className="text-xl font-extrabold text-[#0B1F4B] transition-colors duration-300 group-hover:text-orange-500">
                  {p.title}
                </h3>

                <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-600">
                  {p.description}
                </p>

                <div className="mt-5 flex justify-center border-t border-slate-100 pt-4 sm:justify-start">
                  <a
                    href={ctaHref}
                    className={`${swipe.btnSwipe} inline-flex min-h-11 min-w-[170px] items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-2 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition-colors duration-300`}
                  >
                    {ctaLabel}
                    <LuArrowRight className="text-base transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
