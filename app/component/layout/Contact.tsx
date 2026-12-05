"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { LuArrowRight } from "react-icons/lu";
import { site, type SectionProps, type WanderlyContactData } from "@/data";
import { iconMap } from "../common/IconMap";
import SectionBadge from "../common/SectionBadge";
import swipe from "../common/ButtonSwipe.module.css";
import Image from "next/image";

const inputClass =
  "w-full rounded-lg border border-transparent bg-white px-4 py-3 text-sm text-[#0B1F4B] shadow-sm outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-orange-300 focus:border-orange-400 focus:ring-2 focus:ring-orange-200";

export default function Contact({
  data = site.contact,
  className = "",
  contentClassName = "",
}: SectionProps<WanderlyContactData>) {
  const {
    bgImage,
    badge,
    title,
    description,
    contacts,
    placeholders,
    destinations,
    buttonLabel,
  } = data;

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    description: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // TODO: connect to your contact API / email service
    setForm({
      name: "",
      email: "",
      phone: "",
      destination: "",
      description: "",
    });
  };

  return (
    <section id="contact" className={`bg-sky-50 py-10 md:py-14 ${className}`}>
      <div
        className={`mx-auto grid max-w-[1300px] items-stretch gap-8 px-5 sm:px-8 md:grid-cols-2 lg:gap-12 lg:px-12 ${contentClassName}`}
      >
        {/* Info */}
        <div
          data-reveal="left"
          className="flex flex-col text-center md:text-left"
        >
          <SectionBadge
            label={badge}
            className="justify-center md:justify-start"
          />
          <h2 className="mt-3 text-3xl font-extrabold text-[#0B1F4B] sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700 sm:text-lg">
            {description}
          </p>

          <div className="relative mt-6 min-h-[280px] flex-1 overflow-hidden rounded-2xl">
            <Image
              src={bgImage}
              alt=""
              aria-hidden="true"
              width={1920}
              height={1080}
              sizes="(max-width: 640px) 100vw, 50vw"
              quality={90}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[#0B1F4B]/75" />

            <ul className="relative z-10 space-y-5 p-6 text-left sm:p-8">
              {contacts.map((c) => {
                const Icon = iconMap[c.icon];
                const href = "href" in c ? c.href : undefined;
                const content = (
                  <div>
                    <p className="text-sm font-bold uppercase tracking-wide text-orange-400">
                      {c.label}
                    </p>
                    {c.lines.map((line) => (
                      <span
                        key={line}
                        className="mt-1 block text-base font-semibold text-white sm:text-lg"
                      >
                        {line}
                      </span>
                    ))}
                  </div>
                );

                return (
                  <li key={c.id}>
                    {href ? (
                      <a
                        href={href}
                        className="group/row flex items-start gap-4 transition-opacity hover:opacity-90"
                      >
                        {Icon && (
                          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-500 text-white shadow-md shadow-orange-500/30 transition-transform duration-300 group-hover/row:scale-110">
                            <Icon className="text-xl" />
                          </span>
                        )}
                        {content}
                      </a>
                    ) : (
                      <div className="group/row flex items-start gap-4">
                        {Icon && (
                          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-500 text-white shadow-md shadow-orange-500/30 transition-transform duration-300 group-hover/row:scale-110">
                            <Icon className="text-xl" />
                          </span>
                        )}
                        {content}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Form */}
        <form
          data-reveal="right"
          onSubmit={handleSubmit}
          className="rounded-2xl md:mt-16 bg-white p-5 shadow-[0_16px_40px_rgba(11,31,75,0.12)] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(11,31,75,0.18)] sm:p-6 "
        >
          <div className="space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder={placeholders.name}
                aria-label={placeholders.name}
                className={inputClass}
              />
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder={placeholders.email}
                aria-label={placeholders.email}
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="tel"
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder={placeholders.phone}
                aria-label={placeholders.phone}
                className={inputClass}
              />
              <select
                name="destination"
                required
                value={form.destination}
                onChange={handleChange}
                aria-label={placeholders.destination}
                className={`${inputClass} cursor-pointer ${
                  form.destination ? "" : "text-slate-400"
                }`}
              >
                <option value="" disabled>
                  {placeholders.destination}
                </option>
                {destinations.map((d) => (
                  <option key={d} value={d} className="text-[#0B1F4B]">
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              name="description"
              required
              rows={4}
              value={form.description}
              onChange={handleChange}
              placeholder={placeholders.description}
              aria-label={placeholders.description}
              className={`${inputClass} resize-none`}
            />
          </div>

          <button
            type="submit"
            className={`${swipe.btnSwipe} group/btn cursor-pointer mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg`}
          >
            {buttonLabel}
            <LuArrowRight className="text-base transition-transform duration-300 group-hover/btn:translate-x-1.5" />
          </button>
        </form>
      </div>
    </section>
  );
}
