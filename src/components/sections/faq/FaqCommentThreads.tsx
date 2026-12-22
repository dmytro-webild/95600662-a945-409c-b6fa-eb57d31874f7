import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import NudgeHeader from "@/components/kit/NudgeHeader";
import Media from "@/components/kit/Media";
import { useLanguage } from "@/context/language";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Question = { title: string; description: string; reactions?: number };

type FaqCommentThreadsProps = {
  note?: string;
  title?: string;
  description?: string;
  headerLabel?: string;
  askerLabel?: string;
  avatarSrc?: string;
  avatarAlt?: string;
  items?: Question[];
  ariaLabel?: string;
  className?: string;
};

const AVATARS = [
  "bg-[color-mix(in_srgb,var(--secondary)_45%,var(--background))]",
  "bg-[color-mix(in_srgb,var(--tint-3)_45%,var(--background))]",
  "bg-[color-mix(in_srgb,var(--tint-1)_45%,var(--background))]",
  "bg-[color-mix(in_srgb,var(--accent)_45%,var(--background))]",
];

const CHIPS = [
  "border-secondary bg-[color-mix(in_srgb,var(--secondary)_15%,var(--background))] text-secondary",
  "border-[var(--tint-3)] bg-[color-mix(in_srgb,var(--tint-3)_15%,var(--background))] text-[var(--tint-3)]",
  "border-[var(--tint-1)] bg-[color-mix(in_srgb,var(--tint-1)_15%,var(--background))] text-[var(--tint-1)]",
  "border-accent bg-[color-mix(in_srgb,var(--accent)_15%,var(--background))] text-accent",
];

const Reaction = ({ index }: { index: number }) => {
  const kind = index % 4;
  if (kind === 0)
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" className="size-[0.875rem] fill-current">
        <path d="M2 7h3v7H2zM6 7l3-5c1.2 0 1.8.8 1.5 2L10 6.5h3.2c.9 0 1.5.8 1.3 1.7l-1.1 4.6c-.2.7-.8 1.2-1.5 1.2H6z" />
      </svg>
    );
  if (kind === 1)
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" className="size-[0.875rem]">
        <circle cx="8" cy="8" r="7" className="fill-current" />
        <path d="M5 9.5c1.6 1.8 4.4 1.8 6 0" fill="none" stroke="var(--background)" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="5.8" cy="6.2" r="0.9" fill="var(--background)" />
        <circle cx="10.2" cy="6.2" r="0.9" fill="var(--background)" />
      </svg>
    );
  if (kind === 2)
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" className="size-[0.875rem]" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2 13a6 6 0 0 1 12 0M4.5 13a3.5 3.5 0 0 1 7 0M7 13a1 1 0 0 1 2 0" />
      </svg>
    );
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-[0.875rem]">
      <rect x="3" y="3" width="10" height="10" transform="rotate(45 8 8)" className="fill-current" />
      <path d="M8 5.2v3.4M8 10.4v.4" stroke="var(--background)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
};

const DEFAULT_ITEMS_EN: Question[] = [
  {
    title: "How fast will my website be delivered?",
    description:
      "Our standard delivery timeframe is 2 to 5 business days for eligible website projects, beginning once all required content, assets, information, and payment have been received. Complex projects may require additional time.",
    reactions: 16,
  },
  {
    title: "What is your 3-step process?",
    description:
      "We replace lengthy agency processes with three simple steps: 1. Choose Your Website (Select a package and share requirements), 2. Design & Build (We create the site with premium visual polish and collect feedback), and 3. Launch (Final approval, publication, and handover).",
    reactions: 15,
  },
  {
    title: "What are your Web Design package prices?",
    description:
      "We offer accessible CAD website packages: One Page (Starting at $499 CAD), Starter (Starting at $899 CAD), Business (Starting at $1,499 CAD), and Custom (Starting at $1,999 CAD). All pricing is clear with zero hidden fees.",
    reactions: 14,
  },
  {
    title: "How do Digital Growth plans work?",
    description:
      "Digital Growth plans (Growth Starter, Growth Pro) are presented as optional monthly services that customers can add when needed for ongoing SEO, Google Business tuning, and conversion optimization.",
    reactions: 12,
  },
  {
    title: "Which package is right for small businesses & freelancers?",
    description:
      "One Page ($499 CAD) is perfect for single-page sites, landing pages, contractors, and freelancers. Starter ($899 CAD) suits small businesses wanting up to 5 pages. Business ($1,499 CAD) fits growing companies & restaurants needing up to 10 pages and lead gen tuning. Custom ($1,999 CAD) is for e-commerce and custom apps.",
    reactions: 11,
  },
  {
    title: "What is your payment policy and deposit structure?",
    description:
      "Website projects require a 50% deposit to initiate work, with the remaining balance due prior to launch. Every client receives a detailed written proposal outlining exact scope, deliverables, timeline, and costs before work begins.",
    reactions: 9,
  },
  {
    title: "Do you guarantee search engine rankings or sales volume?",
    description:
      "JOAURA delivers top-tier technical development, strategic SEO foundations, and conversion optimization; however, external market variables mean no specific rankings or sales figures are guaranteed.",
    reactions: 7,
  },
];

const DEFAULT_ITEMS_FR: Question[] = [
  {
    title: "En combien de temps mon site web sera-t-il livré ?",
    description:
      "Notre délai standard de livraison est de 2 à 5 jours ouvrables pour les projets éligibles, débutant une fois l'ensemble du contenu, des éléments visuels, des informations et du paiement reçus. Les projets complexes peuvent nécessiter un délai supplémentaire.",
    reactions: 16,
  },
  {
    title: "Quel est votre processus en 3 étapes ?",
    description:
      "Nous remplaçons les processus longs par trois étapes simples : 1. Choisissez Votre Site Web (sélectionnez un forfait et partagez vos besoins), 2. Design & Création (création du site avec une finition visuelle haut de gamme et ajustements), et 3. Lancement (approbation finale, publication et remise).",
    reactions: 15,
  },
  {
    title: "Quels sont vos forfaits de création web ?",
    description:
      "Nous proposons des forfaits web accessibles en CAD : One Page (À partir de $499 CAD), Starter (À partir de $899 CAD), Business (À partir de $1,499 CAD) et Custom (À partir de $1,999 CAD). Tarifs clairs sans frais cachés.",
    reactions: 14,
  },
  {
    title: "Comment fonctionnent les services de Croissance Digitale ?",
    description:
      "Les forfaits de Croissance Digitale (Growth Starter, Growth Pro) sont présentés comme des services mensuels optionnels que vous pouvez ajouter selon vos besoins pour le SEO et l'optimisation des conversions.",
    reactions: 12,
  },
  {
    title: "Quel forfait convient le mieux aux PME et pigistes ?",
    description:
      "One Page ($499 CAD) est idéal pour landing pages, artisans et pigistes. Starter ($899 CAD) convient aux PME voulant jusqu'à 5 pages. Business ($1,499 CAD) s'adresse aux entreprises et restaurants visant une forte conversion. Custom ($1,999 CAD) convient au e-commerce.",
    reactions: 11,
  },
  {
    title: "Quelle est votre politique d'acompte et de paiement ?",
    description:
      "Les projets web nécessitent un acompte de 50 % au démarrage, le solde de 50 % étant payable avant le lancement officiel. Chaque client reçoit une proposition écrite détaillée précisant portée, livrables et coûts avant le début du projet.",
    reactions: 9,
  },
  {
    title: "Garantissez-vous des classements Google ou un volume de ventes ?",
    description:
      "JOAURA fournit un développement technique haut de gamme, des bases SEO stratégiques et une optimisation de conversion. En raison des variables du marché, aucun classement ou volume de ventes n'est garanti.",
    reactions: 7,
  },
];

const FaqCommentThreads = ({
  note,
  title,
  description,
  headerLabel,
  askerLabel,
  avatarSrc = "https://img.b2bpic.net/free-photo/smiling-happily-with-hand-hip-confident-positive-proud-friendly-attitude_1194-633391.jpg",
  avatarAlt = "friendly advisor smiling",
  items,
  ariaLabel,
  className,
}: FaqCommentThreadsProps) => {
  const { lang } = useLanguage();
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();

  const defaultNote = note ?? (lang === "fr" ? "TRANSPARENCE ET RÉPONSES" : "TRANSPARENCY & ANSWERS");
  const defaultTitle = title ?? (lang === "fr" ? "Foire Aux Questions" : "Frequently Asked Questions");
  const defaultDesc =
    description ??
    (lang === "fr"
      ? "Tout ce que vous devez savoir sur nos prix en CAD, modalités de paiement, forfaits web et plans de croissance."
      : "Everything you need to know about our CAD pricing, payment policy, web packages, and digital growth services.");

  const defaultHeaderLabel = headerLabel ?? (lang === "fr" ? "Question Client" : "Client Inquiry");
  const defaultAskerLabel = askerLabel ?? (lang === "fr" ? "Question Fréquente" : "Frequently Asked");

  const activeItems = items ?? (lang === "fr" ? DEFAULT_ITEMS_FR : DEFAULT_ITEMS_EN);

  const columns = [0, 1].map((side) =>
    activeItems.map((item, index) => ({ item, index })).filter(({ index }) => index % 2 === side)
  );

  return (
    <section aria-label={ariaLabel ?? defaultTitle} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)] px-4 sm:px-6 lg:px-8">
        <NudgeHeader note={defaultNote} title={defaultTitle} description={defaultDesc} />
        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] flex flex-col gap-[clamp(1.5rem,3vw,2.5rem)] lg:flex-row lg:items-start lg:gap-[clamp(2rem,4vw,6rem)]">
          {columns.map((column, side) => (
            <div key={side} className={`contents lg:flex lg:min-w-0 lg:flex-1 lg:flex-col lg:gap-[clamp(1.5rem,3vw,2.5rem)] ${side === 1 ? "lg:mt-[2rem]" : ""}`}>
              {column.map(({ item, index }) => {
                const tone = index % AVATARS.length;
                const rest = side === 0 ? -4 : 4;
                return (
                  <motion.div
                    key={`${item.title}-${index}`}
                    style={{ order: index }}
                    initial="hidden"
                    whileInView="shown"
                    viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                    variants={{
                      hidden: { scale: 0.95, rotate: rest, opacity: 0 },
                      shown: { scale: 1, rotate: 0, opacity: 1, transition: reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 20 } },
                    }}
                    className="flex flex-col gap-[1rem] rounded-[var(--radius-card)] bg-card p-6 shadow-md ring-1 ring-border"
                  >
                    <p className="border-b border-border/80 pb-2.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">{defaultHeaderLabel}</p>
                    <div className="flex gap-4 items-start">
                      <div aria-hidden="true" className={`flex size-10 shrink-0 items-center justify-center rounded-full text-foreground ${AVATARS[tone]}`}>
                        <svg viewBox="0 0 16 16" className="size-5 fill-current">
                          <circle cx="8" cy="5" r="3" />
                          <path d="M2.5 15c0-3.3 2.4-5.5 5.5-5.5s5.5 2.2 5.5 5.5z" />
                        </svg>
                      </div>
                      <div className="flex min-w-0 flex-col items-start gap-1">
                        <p className="font-mono text-xs text-muted-foreground">{defaultAskerLabel}</p>
                        <h3 className="text-balance font-[family-name:var(--font-heading)] text-base font-bold leading-snug">{item.title}</h3>
                        <div className={`mt-1 flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 ${CHIPS[tone]}`}>
                          <Reaction index={tone} />
                          <p className="font-mono text-xs text-foreground">{item.reactions ?? 1}</p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 flex gap-4 items-start">
                      <Media src={avatarSrc} alt={avatarAlt} loading="lazy" decoding="async" className="size-10 shrink-0 rounded-full object-cover ring-1 ring-border" />
                      <motion.p
                        variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
                        transition={reduce ? { duration: 0 } : { duration: base, ease, delay: 0.2 }}
                        className="rounded-lg bg-secondary/60 border border-border/80 min-w-0 flex-1 p-4 text-xs sm:text-sm leading-relaxed text-muted-foreground"
                      >
                        {item.description}
                      </motion.p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqCommentThreads;
