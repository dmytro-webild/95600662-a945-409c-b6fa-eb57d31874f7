import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import NudgeHeader from "@/components/kit/NudgeHeader";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Plan = {
  label?: string;
  title: string;
  price: string;
  period?: string;
  description?: string;
  features?: string[];
  button?: { text: string; href?: string };
};

type PricingFolderTabsProps = {
  note?: string;
  title?: string;
  description?: string;
  items?: Plan[];
  ariaLabel?: string;
  className?: string;
};

const BULLETS = ["bg-secondary", "bg-[var(--tint-1)]", "bg-[var(--tint-3)]", "bg-accent"];

const DEFAULT_ITEMS: Plan[] = [
  { label: "Plan 01", title: "Sprint", price: "$6,500", period: "/project", description: "A focused two week push on one problem.", features: ["Discovery workshop", "Clickable prototype", "Test with five users"], button: { text: "Book a sprint", href: "#contact" } },
  { label: "Plan 02", title: "Brand", price: "$14,000", period: "/project", description: "A full identity, ready for every surface.", features: ["Strategy and naming", "Logo and type system", "Guidelines"], button: { text: "Start a brand", href: "#contact" } },
  { label: "Plan 03", title: "Partner", price: "$9,000", period: "/month", description: "A design team on call, month to month.", features: ["Product and web design", "Weekly reviews", "Design system care"], button: { text: "Talk to us", href: "#contact" } },
];

const PlanCard = ({ plan, index }: { plan: Plan; index: number }) => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [touch, setTouch] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [7, -7]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? -4 : 4, index % 2 === 0 ? 4 : -4]);

  useEffect(() => {
    setTouch(!window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  const scrollTilt = touch && !reduce;

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      style={scrollTilt ? { rotateX, rotateY, transformPerspective: 900 } : undefined}
      className="h-full"
    >
      <DepthTiltCard maxTilt={8} className="h-full">
        <div className="flex h-full flex-col">
          <motion.div
            variants={{ hidden: { scale: 0.6, rotate: -8, opacity: 0 }, shown: { scale: 1, rotate: 0, opacity: 1 } }}
            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 17, delay: index * 0.06 }}
            className="ml-[clamp(1rem,2vw,1.75rem)] w-fit origin-bottom"
          >
            <div className="flex h-[2.5rem] items-center gap-[0.5rem] bg-foreground px-[1.75rem] text-background [clip-path:polygon(0_100%,1.25rem_0,calc(100%-1.25rem)_0,100%_100%)]">
              <div aria-hidden="true" className="size-[0.5rem] bg-background" />
              <p className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase leading-none">{plan.label ?? `Plan ${String(index + 1).padStart(2, "0")}`}</p>
            </div>
          </motion.div>
          <div className="flex grow flex-col bg-card p-[clamp(1.25rem,2.4vw,2rem)] text-card-foreground">
            <h3 className="font-[family-name:var(--font-body)] text-[length:var(--text-h3)] font-medium leading-[1.1] [overflow-wrap:break-word]">{plan.title}</h3>
            <div className="mt-[1rem] flex flex-wrap items-baseline gap-x-[0.4rem]">
              <p className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-h3)] font-medium leading-[1.1]">{plan.price}</p>
              {plan.period && <p className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-small)] uppercase text-muted-foreground">{plan.period}</p>}
            </div>
            {plan.description && <p className="mt-[0.75rem] text-[length:var(--text-body)] leading-[1.45] text-balance text-muted-foreground">{plan.description}</p>}
            <div aria-hidden="true" className="my-[1.25rem] h-px w-full bg-input" />
            <ul className="flex grow flex-col gap-[0.65rem]">
              {(plan.features ?? []).map((feature, featureIndex) => (
                <li key={featureIndex} className="flex items-start gap-[0.65rem]">
                  <div aria-hidden="true" className={`mt-[0.45em] size-[0.55rem] shrink-0 ${BULLETS[featureIndex % BULLETS.length]}`} />
                  <p className="text-[length:var(--text-body)] leading-[1.45]">{feature}</p>
                </li>
              ))}
            </ul>
            {plan.button && (
              <a href={plan.button.href ?? "#"} className="btn-primary mt-[1.75rem] w-full">
                <p className="btn-label">{plan.button.text}</p>
              </a>
            )}
          </div>
        </div>
      </DepthTiltCard>
    </motion.div>
  );
};

const PricingFolderTabs = ({
  note = "plain prices",
  title = "Pricing",
  description,
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: PricingFolderTabsProps) => (
  <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
    <div className="mx-auto w-[var(--container)]">
      <NudgeHeader note={note} title={title} description={description} />
      <div
        className={cn(
          "mx-auto mt-[clamp(2.5rem,5vw,4.5rem)] grid grid-cols-1 gap-[clamp(2rem,3vw,2.5rem)] lg:gap-[var(--gap)]",
          items.length === 1 ? "max-w-[30rem]" : items.length === 2 || items.length === 4 ? "lg:grid-cols-2" : "lg:grid-cols-3",
        )}
      >
        {items.map((plan, index) => (
          <PlanCard key={index} plan={plan} index={index} />
        ))}
      </div>
    </div>
  </section>
);

export default PricingFolderTabs;
