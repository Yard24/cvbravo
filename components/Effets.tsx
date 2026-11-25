"use client";

import { useEffect } from "react";

/** Apparition des blocs au défilement et lueur qui suit le pointeur sur les cartes de services. */
export default function Effets() {
  useEffect(() => {
    const blocs = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    blocs.forEach((b) => observer.observe(b));

    const cartes = document.querySelectorAll<HTMLElement>(".bento-item");
    const suivre = (e: MouseEvent) => {
      const carte = e.currentTarget as HTMLElement;
      const r = carte.getBoundingClientRect();
      carte.style.setProperty("--mouse-x", `${((e.clientX - r.left) / r.width) * 100}%`);
      carte.style.setProperty("--mouse-y", `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    cartes.forEach((c) => c.addEventListener("mousemove", suivre));
    return () => {
      observer.disconnect();
      cartes.forEach((c) => c.removeEventListener("mousemove", suivre));
    };
  }, []);
  return null;
}
