import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import NudgeHeader from "@/components/kit/NudgeHeader";
import NudgeFrame from "@/components/kit/NudgeFrame";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import { useLanguage } from "@/context/language";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Project = {
  title: string;
  category: string;
  type: "Client Project" | "Design Concept";
  description: string;
  date?: string;
  tags?: string[];
  imageSrc: string;
  imageAlt?: string;
  href?: string;
};

type GalleryFolderStackProps = {
  note?: string;
  title?: string;
  description?: string;
  tabLabel?: string;
  linkText?: string;
  fileLabel?: string;
  items?: Project[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_PROJECTS: Project[] = [
  {
    title: "Apex Construction Co.",
    category: "Construction & Contracting",
    type: "Client Project",
    date: "Montreal, QC • 2026",
    description: "High-converting modern digital platform engineered for commercial general contractors and builders across Quebec.",
    tags: ["Construction", "Lead Generation", "Mobile-First", "Client Project"],
    imageSrc: "https://img.b2bpic.net/free-photo/beautiful-prism-light-concept_23-2148599266.jpg",
    imageAlt: "Apex Construction website concept mockup",
    href: "#contact",
  },
  {
    title: "Lumière Dental & Aesthetics",
    category: "Dental & Medical Clinics",
    type: "Client Project",
    date: "Laval, QC • 2026",
    description: "Patient-focused web experience with online appointment scheduling, service guides, and trust-building patient reviews.",
    tags: ["Dental Clinics", "Online Booking", "Local SEO", "Client Project"],
    imageSrc: "https://img.b2bpic.net/free-photo/beautiful-prism-light-deflection_23-2148599264.jpg",
    imageAlt: "Lumiere Dental clinic web interface mockup",
    href: "#contact",
  },
  {
    title: "Élégance Beauty & Spa",
    category: "Beauty & Wellness",
    type: "Design Concept",
    date: "Montreal, QC • Concept",
    description: "Editorial digital experience tailored for luxury wellness, esthetics clinics, and boutique beauty salons.",
    tags: ["Beauty & Spa", "Editorial Design", "Concept Work"],
    imageSrc: "https://img.b2bpic.net/free-photo/beautiful-prism-light-concept_23-2148599230.jpg",
    imageAlt: "Elegance Spa website design mockup",
    href: "#contact",
  },
  {
    title: "Vanguard Realty",
    category: "Real Estate & Architecture",
    type: "Client Project",
    date: "Brossard, QC • 2026",
    description: "Sleek real estate platform engineered to capture high-value property buyers, featuring interactive property showcases.",
    tags: ["Real Estate", "Property Portal", "SEO Strategy", "Client Project"],
    imageSrc: "https://img.b2bpic.net/free-photo/prism-dispersing-light-concept_23-2148599209.jpg",
    imageAlt: "Vanguard Realty web platform mockup",
    href: "#contact",
  },
  {
    title: "Bistro Moderne Montreal",
    category: "Restaurants & Hospitality",
    type: "Design Concept",
    date: "Montreal, QC • Concept",
    description: "Interactive restaurant web application with digital menus, table reservation integration, and mobile ordering flow.",
    tags: ["Restaurants", "UI Design", "Menu & Booking", "Concept Work"],
    imageSrc: "https://img.b2bpic.net/free-photo/professional-employee-analyzing-business-data-pc-copy-space-screen_482257-122713.jpg?_wi=2",
    imageAlt: "Bistro Moderne website mockup",
    href: "#contact",
  },
  {
    title: "Monet Advisory Group",
    category: "Professional Services",
    type: "Client Project",
    date: "Montreal, QC • 2026",
    description: "Authoritative financial advisory web portal designed to establish instant trust and capture corporate consultation inquiries.",
    tags: ["Professional Services", "Corporate Site", "Conversion Design", "Client Project"],
    imageSrc: "https://img.b2bpic.net/free-photo/person-holding-white-smartphone-screen-mockup_9975-133800.jpg?_wi=2",
    imageAlt: "Monet Advisory financial website mockup",
    href: "#contact",
  },
];

const TONES = [
  { card: "bg-secondary text-secondary-foreground", chip: "bg-deep text-secondary", frame: "foreground" as const, deep: false },
  { card: "bg-deep text-deep-foreground", chip: "bg-foreground text-background", frame: "foreground" as const, deep: true },
  { card: "bg-[var(--tint-1)] text-secondary-foreground", chip: "bg-deep text-[var(--tint-1)]", frame: "foreground" as const, deep: false },
  { card: "bg-accent text-accent-foreground", chip: "bg-background text-accent", frame: "background" as const, deep: false },
];

const TAB_PLACE = [
  "lg:ml-0 lg:pl-[1.5rem] lg:pr-[5.5rem] lg:[clip-path:polygon(0_0,calc(100%-4.5rem)_0,100%_100%,0_100%)]",
  "lg:ml-[18%] lg:px-[5.5rem] lg:[clip-path:polygon(4.5rem_0,calc(100%-4.5rem)_0,100%_100%,0_100%)]",
  "lg:ml-[44%] lg:px-[5.5rem] lg:[clip-path:polygon(4.5rem_0,calc(100%-4.5rem)_0,100%_100%,0_100%)]",
  "lg:ml-auto lg:mr-[5%] lg:px-[5.5rem] lg:[clip-path:polygon(4.5rem_0,calc(100%-4.5rem)_0,100%_100%,0_100%)]",
];

const SHRINK = 0.04;
const TILT = 6;
const PEEK = 14;

type CardProps = { item: Project; index: number; total: number; progress: MotionValue<number>; tabLabel: string; linkText: string; fileLabel: string };

const FolderCard = ({ item, index, total, progress, tabLabel, linkText }: CardProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const tone = TONES[index % TONES.length];
  const deepTone = tone.deep ? "deep" : undefined;
  const lastIndex = total - 1;
  const segment = 1 / Math.max(lastIndex, 1);
  const start = Math.min(index * segment, 0.999);
  const behind = lastIndex - index;
  const scale = useTransform(progress, [start, 1], [1, 1 - behind * SHRINK]);
  const rotateX = useTransform(progress, [start, Math.min(start + segment, 1)], [0, behind ? TILT : 0]);
  const dim = useTransform(progress, [start, 1], [0, Math.min(behind * 0.16, 0.5)]);
  const still = reduce || !behind;
  const number = String(index + 1).padStart(2, "0");

  const isReal = item.type === "Client Project";

  return (
    <li className="sticky [perspective:1600px]" style={{ top: `calc(clamp(4.5rem, 10svh, 7rem) + ${index * PEEK}px)` }}>
      <motion.article style={still ? undefined : { scale, rotateX }} className="relative flex w-full origin-top flex-col will-change-transform">
        <div
          data-tone={deepTone}
          className={cn(
            "relative -mb-px flex h-[2.75rem] w-fit items-center gap-[0.5rem] pl-[1.25rem] pr-[3.75rem] [clip-path:polygon(0_0,calc(100%-2.75rem)_0,100%_100%,0_100%)] lg:h-[4.5rem]",
            TAB_PLACE[index % TAB_PLACE.length],
            tone.card,
          )}
        >
          <svg viewBox="0 0 12 12" aria-hidden="true" className="size-[0.75rem] flex-none" fill="currentColor">
            <path d="M0 8h4v4H0zM4 4h4v8H4zM8 0h4v12H8z" />
          </svg>
          <p aria-hidden="true" className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase leading-none">
            {tabLabel} {number} • {item.category}
          </p>
          {!still && <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-black" />}
        </div>
        <div
          data-tone={deepTone}
          className={cn(
            "relative flex h-[calc(100svh-clamp(4.5rem,10svh,7rem)-5.5rem)] max-h-[48rem] flex-col gap-[1.25rem] p-[0.75rem] lg:grid lg:h-[min(calc(100svh-clamp(4.5rem,10svh,7rem)-8rem),44rem)] lg:grid-cols-2 lg:gap-0 lg:p-[1rem]",
            tone.card,
          )}
        >
          <div className="flex min-w-0 flex-none flex-col gap-[1.25rem] px-[0.5rem] pt-[0.75rem] lg:h-full lg:justify-between lg:px-[1rem] lg:pb-[1rem] lg:pt-[2rem]">
            <div className="flex flex-col gap-[0.75rem] lg:gap-[1.25rem]">
              <div className="flex flex-wrap items-center gap-[0.625rem]">
                <span className={cn(
                  "inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-xs uppercase font-semibold tracking-wider",
                  isReal ? "bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30" : "bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-500/30"
                )}>
                  {isReal ? "✓ Real Client Project" : "✦ Design Concept"}
                </span>
                {item.date && (
                  <p className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-small)] uppercase leading-none text-muted-foreground">{item.date}</p>
                )}
              </div>
              <h3 className="text-balance font-[family-name:var(--font-body)] text-[length:var(--text-h2)] font-medium leading-[1.05] tracking-[-0.03em] [overflow-wrap:anywhere]">{item.title}</h3>
              {item.description && <p className="max-w-[26rem] text-balance text-[length:var(--text-body)] leading-[1.4]">{item.description}</p>}
              {item.href && (
                <a href={item.href} className="btn-link mt-[0.25rem] self-start text-inherit">
                  {linkText}
                  <svg viewBox="0 0 12 12" aria-hidden="true" className="size-[0.625rem]" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M2 10 L10 2 M4 2 H10 V8" />
                  </svg>
                </a>
              )}
            </div>
            {item.tags && item.tags.length > 0 && (
              <div className="flex flex-wrap gap-[0.75rem]">
                {item.tags.map((tag, tagIndex) => (
                  <motion.div
                    key={`${tag}-${tagIndex}`}
                    initial={reduce ? false : { scale: 0.6, rotate: -8, opacity: 0 }}
                    whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 440, damping: 17 }}
                    className={cn("pb-[0.375rem] pl-[0.5rem] pr-[0.625rem] pt-[0.75rem] [clip-path:polygon(0_0,1.25rem_0,1.625rem_0.375rem,100%_0.375rem,100%_100%,0_100%)]", tone.chip)}
                  >
                    <p className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-small)] uppercase leading-none">{tag}</p>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
          <NudgeFrame tone={tone.frame} delay={0.1} className="min-h-[10rem] flex-1 lg:h-full lg:flex-none">
            <motion.div
              variants={{ hidden: { clipPath: "inset(100% 0% 0% 0%)", scale: 1.08 }, shown: { clipPath: "inset(0% 0% 0% 0%)", scale: 1 } }}
              transition={reduce ? { duration: 0 } : { duration: kit.base, ease: kit.easeInOut }}
              className="absolute inset-0 overflow-hidden"
            >
              <ImageScrollParallax imageSrc={item.imageSrc} imageAlt={item.imageAlt ?? item.title} strength={index % 2 ? 0.16 : 0.1} className="absolute inset-0 aspect-auto h-full rounded-none" />
            </motion.div>
            <div className={cn("absolute right-[1rem] top-[1rem] flex items-center gap-[0.5rem] p-[0.375rem] pr-[0.625rem]", tone.chip)}>
              <span className="whitespace-nowrap font-mono text-[length:var(--text-small)] uppercase leading-none">{item.type}</span>
            </div>
          </NudgeFrame>
          {!still && <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-black" />}
        </div>
      </motion.article>
    </li>
  );
};

const GalleryFolderStack = ({
  ariaLabel,
  className,
}: GalleryFolderStackProps) => {
  const listRef = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.0005 });
  const { lang } = useLanguage();

  const labels = {
    en: {
      note: "PORTFOLIO EXPERIENCE",
      title: "Featured Works & Concepts",
      description: "Explore custom websites and high-converting design systems engineered for Montreal and Quebec businesses across key industries.",
      tabLabel: "Project",
      linkText: "Request Similar Website",
    },
    fr: {
      note: "PORTFOLIO & EXPÉRIENCE",
      title: "Projets & Concepts Réalisés",
      description: "Découvrez nos créations sur mesure et interfaces hautement performantes conçues pour les entreprises du Québec.",
      tabLabel: "Projet",
      linkText: "Demander un projet similaire",
    },
  };

  const l = labels[lang];

  return (
    <section data-scene aria-label={ariaLabel ?? l.title} className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <NudgeHeader note={l.note} title={l.title} description={l.description} />
        <ul ref={listRef} className="mt-[clamp(2.5rem,5vw,4.5rem)] flex flex-col gap-[12svh]">
          {DEFAULT_PROJECTS.map((item, index) => (
            <FolderCard key={index} item={item} index={index} total={DEFAULT_PROJECTS.length} progress={progress} tabLabel={l.tabLabel} linkText={l.linkText} fileLabel={item.type} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default GalleryFolderStack;
