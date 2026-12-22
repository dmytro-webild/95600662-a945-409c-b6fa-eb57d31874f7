"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import NudgeHeader from "@/components/kit/NudgeHeader";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type AlternatingStatRowsItem = {
  figure?: string;
  heading: string;
  description?: string;
  tag?: string;
  imageSrc: string;
  imageAlt?: string;
};

export type AlternatingStatRowsProps = {
  items: AlternatingStatRowsItem[];
  className?: string;
  ariaLabel?: string;
  headerNote?: string;
  headerTitle?: string;
  headerDescription?: string;
};

const AlternatingStatRows = ({
  items,
  className,
  ariaLabel,
  headerNote,
  headerTitle,
  headerDescription,
}: AlternatingStatRowsProps) => {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const splits: SplitText[] = [];

        gsap.utils.toArray<HTMLElement>("[data-rows-text]", root).forEach((el) => {
          const split = SplitText.create(el, { type: "words", mask: "words", autoSplit: true, aria: "none" });
          splits.push(split);
          gsap.set(el, { opacity: 1 });
          gsap.fromTo(
            split.words,
            { yPercent: 110, opacity: 0, filter: "blur(6px)" },
            {
              yPercent: 0,
              opacity: 1,
              filter: "blur(0px)",
              ease: "power3.out",
              stagger: 0.08,
              duration: 0.9,
              scrollTrigger: { trigger: el, start: "top 85%", once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-rows-figure]", root).forEach((figure) => {
          const img = figure.querySelector("img");
          if (!img) return;
          gsap.fromTo(
            img,
            { yPercent: -8, scale: 1.12 },
            {
              yPercent: 8,
              scale: 1.12,
              ease: "none",
              scrollTrigger: { trigger: figure, start: "top bottom", end: "bottom top", scrub: 0.3 },
            },
          );
        });

        return () => splits.forEach((s) => s.revert());
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  if (!items.length) return null;

  return (
    <section
      ref={rootRef}
      aria-label={ariaLabel ?? "Key Features"}
      className={cn("relative w-full py-[var(--section-space)] bg-background text-foreground", className)}
    >
      <div className="mx-auto flex w-full max-w-[var(--container)] flex-col gap-16 px-5 lg:gap-28 lg:px-8">
        {(headerNote || headerTitle || headerDescription) && (
          <NudgeHeader
            note={headerNote}
            title={headerTitle}
            description={headerDescription}
          />
        )}

        <div className="flex flex-col gap-20 lg:gap-32">
          {items.map((item, i) => {
            const reverse = i % 2 === 1;
            const figureNum = item.figure ?? String(i + 1).padStart(2, "0");

            return (
              <div
                key={`${item.heading}-${i}`}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-x-12"
              >
                {/* Image Column */}
                <div
                  data-rows-figure
                  className={cn(
                    "relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-card)] border border-border/50 shadow-lg lg:col-span-6",
                    reverse ? "lg:col-start-7 lg:row-start-1" : "lg:col-start-1 lg:row-start-1",
                  )}
                >
                  <img
                    src={item.imageSrc}
                    alt={item.imageAlt ?? item.heading}
                    loading="lazy"
                    draggable={false}
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover will-change-transform"
                  />
                  {item.tag && (
                    <div className="absolute top-4 left-4 rounded-full border border-border/60 bg-background/80 px-3 py-1 font-[family-name:var(--font-label)] text-xs font-semibold uppercase tracking-wider text-foreground backdrop-blur-md">
                      {item.tag}
                    </div>
                  )}
                </div>

                {/* Content Column */}
                <div
                  className={cn(
                    "flex flex-col justify-center gap-4 lg:col-span-6",
                    reverse ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-7 lg:row-start-1",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-[family-name:var(--font-heading)] text-4xl lg:text-6xl font-bold tracking-tight text-primary/40">
                      {figureNum}
                    </span>
                    <div className="h-px flex-1 bg-border/60" />
                  </div>

                  <h3
                    data-rows-text
                    className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl lg:text-[length:var(--text-h2)] font-medium leading-[1.1] tracking-tight text-balance"
                  >
                    {item.heading}
                  </h3>

                  {item.description && (
                    <p className="mt-2 text-[length:var(--text-body)] leading-relaxed text-muted-foreground text-balance">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AlternatingStatRows;
