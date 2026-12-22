"use client";

import { useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Plus, ArrowRight, CheckCircle2 } from "lucide-react";
import NudgeHeader from "@/components/kit/NudgeHeader";

export type ExpandingCardItem = {
  tag: string;
  title: string;
  description?: string;
  tags?: string[];
  href?: string;
  buttonText?: string;
};

export type ExpandingQuoteCardsProps = {
  items: ExpandingCardItem[];
  initialIndex?: number;
  className?: string;
  ariaLabel?: string;
  headerNote?: string;
  headerTitle?: string;
  headerDescription?: string;
};

const ExpandingQuoteCards = ({
  items,
  initialIndex = 0,
  className = "",
  ariaLabel = "Specialized Services",
  headerNote,
  headerTitle,
  headerDescription,
}: ExpandingQuoteCardsProps) => {
  const [active, setActive] = useState(initialIndex);
  const reduce = useReducedMotion();
  const transition = reduce ? { duration: 0 } : { type: "spring" as const, duration: 0.45, bounce: 0 };
  const n = items.length;

  if (n === 0) return null;

  return (
    <section aria-label={ariaLabel} className={`w-full py-[var(--section-space)] text-foreground ${className}`}>
      <div className="mx-auto w-[var(--container)] px-4 sm:px-6 lg:px-8">
        {(headerNote || headerTitle || headerDescription) && (
          <NudgeHeader
            note={headerNote}
            title={headerTitle}
            description={headerDescription}
            className="mb-[clamp(2.5rem,5vw,4.5rem)]"
          />
        )}

        <div
          style={
            {
              "--open-w": `calc((100cqw - ${n - 1} * 0.75rem - ${n} * 3.5rem) * ${66 / (66 + 17 * (n - 1))})`,
              "--closed-w": `calc((100cqw - ${n - 1} * 0.75rem - ${n} * 3.5rem) * ${17 / (66 + 17 * (n - 1))})`,
            } as CSSProperties
          }
          className="@container mx-auto flex w-full flex-col gap-4 lg:h-[540px] lg:flex-row lg:gap-3"
        >
          {items.map((item, i) => {
            const open = i === active;
            const number = String(i + 1).padStart(2, "0");

            return (
              <motion.div
                key={`${item.title}-${i}`}
                role="button"
                tabIndex={0}
                aria-expanded={open}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(i);
                  }
                }}
                initial={false}
                animate={{ flexGrow: open ? 66 : 17 }}
                transition={transition}
                className={`relative flex min-w-0 basis-auto cursor-pointer flex-col justify-between overflow-hidden rounded-[var(--radius-card)] p-6 transition-colors duration-300 lg:basis-0 lg:p-8 ${
                  open
                    ? "bg-secondary text-secondary-foreground shadow-xl ring-1 ring-border"
                    : "bg-card text-card-foreground border border-border/60 hover:border-border hover:bg-secondary/40"
                }`}
              >
                {/* Header Tag / Step number */}
                <div className="flex items-center justify-between gap-2">
                  <p className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-wider text-muted-foreground">
                    {number} • {item.tag}
                  </p>
                  <motion.div
                    initial={false}
                    animate={{ rotate: open ? 45 : 0 }}
                    transition={transition}
                    aria-hidden="true"
                    className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                      open ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </motion.div>
                </div>

                {/* Closed collapsed title on desktop */}
                {!open && (
                  <div className="mt-6 hidden flex-1 flex-col justify-end lg:flex">
                    <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-medium leading-snug line-clamp-2">
                      {item.title}
                    </h3>
                  </div>
                )}

                {/* Expanded content view */}
                {open && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={transition}
                    className="mt-4 flex flex-1 flex-col justify-between"
                  >
                    <div>
                      <h3 className="font-[family-name:var(--font-heading)] text-2xl font-medium leading-tight tracking-tight lg:text-[length:var(--text-h2)]">
                        {item.title}
                      </h3>

                      {item.description && (
                        <p className="mt-4 max-w-xl text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      )}

                      {item.tags && item.tags.length > 0 && (
                        <div className="mt-6 flex flex-wrap gap-2">
                          {item.tags.map((t, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/60 px-3 py-1 font-[family-name:var(--font-label)] text-xs text-foreground/90 backdrop-blur-sm"
                            >
                              <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {item.href && (
                      <div className="mt-8 pt-4">
                        <a
                          href={item.href}
                          onClick={(e) => e.stopPropagation()}
                          className="btn-primary inline-flex items-center gap-2 rounded-[var(--radius-button)] px-5 py-2.5 text-sm font-medium"
                        >
                          {item.buttonText ?? "Start Project"}
                          <ArrowRight className="h-4 w-4" />
                        </a>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* Mobile collapsed summary */}
                {!open && (
                  <div className="mt-3 lg:hidden">
                    <h3 className="font-[family-name:var(--font-heading)] text-lg font-medium">
                      {item.title}
                    </h3>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExpandingQuoteCards;
