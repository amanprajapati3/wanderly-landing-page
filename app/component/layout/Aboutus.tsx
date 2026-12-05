import { LuArrowRight, LuPlane } from "react-icons/lu";
import { site, type SectionProps, type WanderlyAboutData } from "@/data";
import { iconMap } from "../common/IconMap";
import Image from "next/image";

export default function About({
  data = site.about,
  className = "",
  contentClassName = "",
}: SectionProps<WanderlyAboutData>) {
  const { badge, title, description, features, mainImage, smallImage } = data;

  return (
    <section id="about" className={`bg-white py-8 md:py-12 ${className}`}>
      <div
        className={`mx-auto grid max-w-[1300px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2  ${contentClassName}`}
      >
        {/* Image collage */}
        <div
          data-reveal="left"
          className="relative mx-auto order-2 h-[300px] w-full max-w-[540px] sm:h-[380px] lg:mx-0 lg:h-[400px]"
        >
          {/* Main photo */}
          <div className="group absolute left-0 top-6 w-[68%] -rotate-[6deg] rounded-2xl bg-white p-1.5 shadow-[0_12px_35px_rgba(11,31,75,0.18)] transition duration-500 hover:z-10 hover:-translate-y-1 hover:rotate-0 hover:scale-105 hover:shadow-[0_18px_45px_rgba(11,31,75,0.28)]">
            <Image
              src={mainImage.src}
              alt={mainImage.alt}
              width={800}
              height={600}
              sizes="(max-width: 768px) 68vw, 40vw"
              className="aspect-[4/3] w-full rounded-xl object-cover transition-transform duration-700 group-hover:scale-110"
              quality={90}
            />
          </div>

          {/* Small overlapping photo */}
          <div className="group absolute bottom-2 right-2 w-[56%] rotate-[5deg] rounded-2xl bg-white p-1.5 shadow-[0_12px_35px_rgba(11,31,75,0.22)] transition duration-500 hover:z-10 hover:-translate-y-1 hover:rotate-0 hover:scale-105 hover:shadow-[0_18px_45px_rgba(11,31,75,0.28)] sm:right-0">
            <Image
              src={smallImage.src}
              alt={smallImage.alt}
              width={800}
              height={600}
              sizes="(max-width: 768px) 56vw, 35vw"
              quality={90}
              className="aspect-[4/3] w-full rounded-xl object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>

          {/* Dotted flight path + plane */}
          <svg
            aria-hidden="true"
            viewBox="0 0 240 110"
            className="absolute -top-2 right-0 hidden h-24 w-52 text-[#0B1F4B]/40 sm:block"
            fill="none"
          >
            <path
              d="M0 90 C 35 20, 85 110, 130 60 S 190 30, 225 18"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="3 5"
              strokeLinecap="round"
            />
          </svg>
          <LuPlane
            aria-hidden="true"
            className="absolute right-0 top-0 hidden rotate-[20deg] text-3xl text-[#0B1F4B] sm:block"
            fill="currentColor"
          />
        </div>

        {/* Content */}
        <div
          data-reveal="right"
          className="mx-auto order-1 max-w-xl text-center lg:mx-0 lg:text-left"
        >
          <div className="flex items-center justify-center gap-3 lg:justify-start">
            <span className="h-0.5 w-6 bg-orange-500" />
            <span className="text-xs md:text-sm font-bold uppercase tracking-wider text-orange-500">
              {badge}
            </span>
          </div>

          <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#0B1F4B] sm:text-4xl">
            {title}
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-700 sm:text-base lg:mx-0">
            {description}
          </p>

          <ul className="mx-auto mt-5 grid max-w-lg grid-cols-1 gap-3 text-left sm:grid-cols-2 lg:mx-0">
            {features.map((feature) => {
              const Icon = iconMap[feature.icon];
              return (
                <li
                  key={feature.id}
                  className="flex items-center gap-3 text-sm font-semibold text-[#0B1F4B]"
                >
                  <span className="flex h-9 w-9 md:w-12 md:h-12 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-500">
                    <Icon aria-hidden="true" className="text-lg md:text-2xl" />
                  </span>
                  <span>{feature.title}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
