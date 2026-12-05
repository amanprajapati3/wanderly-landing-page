"use client";

import { useEffect } from "react";
import "./reveal.css";

const SELECTOR = "[data-reveal]";

/**
 * Marks an element as revealed using a data attribute instead of a class.
 * React re-renders (e.g. opening a FAQ item) rewrite `className`, which would
 * wipe an imperatively-added class, but never touch attributes it doesn't own.
 */
function show(el: Element) {
  el.setAttribute("data-revealed", "");
}

/**
 * Reveals every `[data-reveal]` element once it scrolls into view.
 * Newly mounted nodes (e.g. slider cards that remount on resize) are picked up
 * by a MutationObserver so they also animate correctly.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(SELECTOR));

    if (!("IntersectionObserver" in window)) {
      elements.forEach(show);
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          show(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    const observed = new WeakSet<Element>();

    const register = (el: Element) => {
      if (observed.has(el)) return;
      observed.add(el);

      if (reduceMotion.matches) {
        show(el);
        return;
      }

      observer.observe(el);
    };

    const registerWithin = (root: ParentNode) => {
      if (root instanceof Element && root.matches(SELECTOR)) register(root);
      root.querySelectorAll(SELECTOR).forEach(register);
    };

    registerWithin(document);

    const mutation = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof Element) registerWithin(node);
        });
      });
    });

    mutation.observe(document.body, { childList: true, subtree: true });

    const handleReduceChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      observer.disconnect();
      document.querySelectorAll(SELECTOR).forEach(show);
    };

    reduceMotion.addEventListener("change", handleReduceChange);

    return () => {
      observer.disconnect();
      mutation.disconnect();
      reduceMotion.removeEventListener("change", handleReduceChange);
    };
  }, []);

  return null;
}
