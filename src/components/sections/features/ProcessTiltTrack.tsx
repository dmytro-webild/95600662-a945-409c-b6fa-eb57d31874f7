import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import HorizontalScrollSection from "@/components/animation/HorizontalScrollSection";
import NudgeHeader from "@/components/kit/NudgeHeader";
import { useImageReady } from "@/components/kit/kitMotion";
import { MotionMedia } from "@/components/kit/Media";
import { useLanguage } from "@/context/language";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Step = { title: string; description?: string; imageSrc: string; imageAlt?: string };

type ProcessTiltTrackProps = {
  note?: string;
  title?: string;
  description?: string;
  stepLabel?: string;
  fileLabel?: string;
  items?: Step[];
  ariaLabel?: string;
  className?: string;
};

const STEPS_EN: Step[] = [
  {
    title: "1. Discovery",
    description: "Deep dive into your business, growth goals, target customers, and competitive market positioning in Quebec.",
    imageSrc: "https://img.b2bpic.net/free-photo/businessman-designing-layout_53876-94872.jpg?_wi=1",
    imageAlt: "Discovery and business goal alignment",
  },
  {
    title: "2. Strategy & Design",
    description: "Architect site structure, craft custom UI layouts, editorial typography, and conversion-oriented visual direction.",
    imageSrc: "https://img.b2bpic.net/free-photo/web-page-design-user-interface-template-copy-space_53876-120721.jpg?_wi=1",
    imageAlt: "Strategy and custom website design",
  },
  {
    title: "3. Development & Optimization",
    description: "Engineering clean, mobile-first, ultra-fast web pages with search engine optimization (SEO) built directly into the codebase.",
    imageSrc: "https://img.b2bpic.net/free-photo/extreme-close-up-shot-lines-code-displayed-computer-monitors_482257-94050.jpg?_wi=1",
    imageAlt: "Clean code development and performance testing",
  },
  {
    title: "4. Launch & Support",
    description: "Seamless website deployment, domain configuration, Google analytics setup, and ongoing founder support.",
    imageSrc: "https://img.b2bpic.net/free-photo/financial-application-ui-pc-screen-showing-company-revenue_482257-119232.jpg?_wi=1",
    imageAlt: "Launch and ongoing maintenance support",
  },
];

const STEPS_FR: Step[] = [
  {
    title: "1. Découverte & Analyse",
    description: "Compréhension approfondie de votre entreprise, vos objectifs de croissance et votre clientèle cible au Québec.",
    imageSrc: "https://img.b2bpic.net/free-photo/businessman-designing-layout_53876-94872.jpg?_wi=2",
    imageAlt: "Phase de découverte et objectifs",
  },
  {
    title: "2. Stratégie & Design",
    description: "Conception de l'architecture du site, création d'interfaces sur mesure et optimisation de la conversion.",
    imageSrc: "https://img.b2bpic.net/free-photo/web-page-design-user-interface-template-copy-space_53876-120721.jpg?_wi=2",
    imageAlt: "Stratégie et design de site web",
  },
  {
    title: "3. Développement & SEO",
    description: "Intégration technique mobile-first, rapidité de chargement exceptionnelle et référencement naturel optimisé.",
    imageSrc: "https://img.b2bpic.net/free-photo/extreme-close-up-shot-lines-code-displayed-computer-monitors_482257-94050.jpg?_wi=2",
    imageAlt: "Développement web et tests de performance",
  },
  {
    title: "4. Lancement & Support",
    description: "Mise en ligne fluide, configuration Google Analytics, nom de domaine et accompagnement continu.",
    imageSrc: "https://img.b2bpic.net/free-photo/financial-application-ui-pc-screen-showing-company-revenue_482257-119232.jpg?_wi=2",
    imageAlt: "Lancement et support continu",
  },
];

const TONES = [
  { card: "bg-secondary text-secondary-foreground", chip: "bg-deep text-secondary" },
  { card: "bg-[var(--tint-1)] text-secondary-foreground", chip: "bg-deep text-[var(--tint-1)]" },
  { card: "bg-[var(--tint-3)] text-secondary-foreground", chip: "bg-deep text-[var(--tint-3)]" },
  { card: "bg-accent text-accent-foreground", chip: "bg-background text-accent" },
];

const TRAVEL = 0.1;
const SHIFT = (TRAVEL / (1 + 2 * TRAVEL)) * 100;
const REST = 2;
const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

type CardProps = { item: Step; index: number; x: MotionValue<number>; drift?: MotionValue<string>; reduce: boolean; stepLabel: string; fileLabel: string };

const StepCard = ({ item, index, x, drift, reduce, stepLabel, fileLabel }: CardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const popIn = useInView(popRef, { once: true, amount: 0.05 });
  const popReady = useImageReady(popRef, popIn);
  const geo = useRef({ center: 0, view: 1 });
  const tone = TONES[index % TONES.length];
  const sign = index % 2 ? 1 : -1;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      geo.current = { center: el.offsetLeft + el.offsetWidth / 2, view: window.innerWidth };
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const rotate = useTransform(x, (value) => {
    const { center, view } = geo.current;
    const away = clamp01(Math.abs(center + value - view / 2) / (view / 2));
    return sign * REST * (0.3 + 0.7 * away);
  });

  return (
    <motion.div ref={ref} style={{ rotate: reduce ? sign * REST : rotate }} className="flex w-[78vw] will-change-transform lg:w-[26rem]">
      <motion.div
        ref={popRef}
        initial={reduce ? false : { scale: 0.6, rotate: sign * 8, opacity: 0 }}
        animate={popIn && popReady ? { scale: 1, rotate: 0, opacity: 1 } : undefined}
        transition={{ type: "spring", stiffness: 420, damping: 17, delay: (index % 3) * 0.06 }}
        className="flex w-full flex-col"
      >
        <div className={cn("relative -mb-px ml-[1rem] flex h-[2.75rem] w-fit items-center px-[3.25rem] [clip-path:polygon(2.75rem_0,calc(100%-2.75rem)_0,100%_100%,0_100%)]", tone.card)}>
          <div className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase leading-none">
            <p className="inline">{stepLabel}</p> <p aria-hidden="true" className="inline">{String(index + 1).padStart(2, "0")}</p>
          </div>
        </div>
        <div className={cn("flex flex-1 flex-col gap-[1rem] p-[0.75rem] pb-[1.5rem]", tone.card)}>
          <div className="relative h-[clamp(8rem,calc(100svh-33rem),18rem)] overflow-hidden border border-current">
            <MotionMedia
              src={item.imageSrc}
              alt={item.imageAlt ?? item.title}
              loading="lazy"
              decoding="async"
              style={drift ? { x: drift, left: `${-TRAVEL * 100}%`, width: `${(1 + 2 * TRAVEL) * 100}%` } : undefined}
              className="absolute inset-y-0 left-0 h-full w-full max-w-none object-cover will-change-transform"
            />
            {fileLabel && (
              <div className={cn("absolute right-[0.75rem] top-[0.75rem] flex items-center gap-[0.5rem] p-[0.375rem] pr-[0.625rem]", tone.chip)}>
                <svg viewBox="0 0 20 20" aria-hidden="true" className="size-[1rem] flex-none" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M1 1 H19 V19 H1 Z M4 15 L8.5 9 L12 12.5 L16 6" />
                </svg>
                <p className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-small)] uppercase leading-none">{fileLabel}</p>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-[0.5rem] px-[0.5rem]">
            <h3 className="text-balance font-[family-name:var(--font-body)] text-[length:var(--text-h3)] font-medium leading-[1.1] tracking-[-0.03em] [overflow-wrap:anywhere]">{item.title}</h3>
            {item.description && <p className="text-balance text-[length:var(--text-body)] leading-[1.4]">{item.description}</p>}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProcessTiltTrack = ({
  ariaLabel,
  className,
}: ProcessTiltTrackProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = Boolean(useReducedMotion());
  const x = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, (p) => `${-SHIFT + clamp01(p) * 2 * SHIFT}%`);
  const { lang } = useLanguage();

  const labels = {
    en: {
      note: "CUSTOMER JOURNEY",
      title: "The 4-Stage JOAURA Process",
      description: "A simple, stress-free path from initial idea to high-converting website.",
      stepLabel: "Phase",
      fileLabel: "Process.jpg",
    },
    fr: {
      note: "PARCOURS CLIENT",
      title: "Le Processus JOAURA en 4 Étapes",
      description: "Un parcours simple et structuré, de l'idée initiale jusqu'à la mise en ligne.",
      stepLabel: "Étape",
      fileLabel: "Processus.jpg",
    },
  };

  const l = labels[lang];
  const items = lang === "fr" ? STEPS_FR : STEPS_EN;

  return (
    <section data-scene aria-label={ariaLabel ?? l.title} className={cn("relative pb-[var(--section-space)] text-foreground", className)}>
      <div ref={trackRef}>
        <HorizontalScrollSection
          progress={false}
          compact
          x={x}
          header={<NudgeHeader note={l.note} title={l.title} description={l.description} className="ml-[calc(50%-min(100vw-2*var(--gutter),var(--max-w))/2)] w-[min(100vw-2*var(--gutter),var(--max-w))]" />}
          trackClassName="items-stretch gap-[clamp(1rem,2.5vw,2.5rem)] px-[calc((100vw-min(100vw-2*var(--gutter),var(--max-w)))/2)] py-[1.5rem]"
        >
          {items.map((item, index) => (
            <StepCard key={index} item={item} index={index} x={x} drift={reduce ? undefined : drift} reduce={reduce} stepLabel={l.stepLabel} fileLabel={l.fileLabel} />
          ))}
        </HorizontalScrollSection>
      </div>
    </section>
  );
};

export default ProcessTiltTrack;
