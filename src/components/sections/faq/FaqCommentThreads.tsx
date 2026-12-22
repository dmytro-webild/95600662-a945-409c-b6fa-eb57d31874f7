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
      "All website projects are delivered in 2 to 5 business days (2–3 days for local service providers, 2–4 days for freelancers, and 3–5 days for small businesses & startups) with direct 1-on-1 founder execution and high-end agency polish.",
    reactions: 16,
  },
  {
    title: "What is your payment policy & deposit process?",
    description:
      "Website projects require a 50% deposit to initiate work, with the final 50% balance due prior to launch. Every client receives a detailed written proposal outlining exact scope, deliverables, timeline, and costs before work begins.",
    reactions: 12,
  },
  {
    title: "Are web hosting, domain, and third-party tools included?",
    description:
      "Our package prices cover website design and engineering. Web hosting, domain registration, advertising budgets, paid software, and third-party services are separate costs that we help set up transparently.",
    reactions: 9,
  },
  {
    title: "How do Web Design packages differ from Digital Growth plans?",
    description:
      "Web Design packages (Starter $1,499 CAD, Business $2,499 CAD, Premium $3,999+ CAD) are one-time investments for site creation. Digital Growth plans (Growth Starter $499 CAD/mo, Growth Pro $899 CAD/mo) are optional recurring monthly services for ongoing SEO & CRO.",
    reactions: 14,
  },
  {
    title: "Which Web Design package is best for my business?",
    description:
      "Starter is ideal for small businesses needing up to 5 custom pages. Business ($2,499 CAD, recommended) fits companies wanting up to 10 pages, lead generation tuning, and analytics. Premium ($3,999+ CAD) is for complex sites, e-commerce, or custom integrations.",
    reactions: 11,
  },
  {
    title: "Can I get a custom quote for bilingual (EN/FR) or specialized features?",
    description:
      "Yes! Bilingual English/French architecture, custom web portals, and specialized e-commerce features can be quoted separately based on your specific requirements.",
    reactions: 8,
  },
  {
    title: "Do you guarantee search engine rankings or sales results?",
    description:
      "JOAURA delivers top-tier technical development, strategic SEO foundations, and conversion optimization; however, search engine algorithms and external market variables mean no guaranteed rankings or sales figures are promised.",
    reactions: 7,
  },
];

const DEFAULT_ITEMS_FR: Question[] = [
  {
    title: "En combien de temps mon site web sera-t-il livré ?",
    description:
      "Tous les projets web sont livrés en 2 à 5 jours ouvrables (2-3 jours pour services locaux, 2-4 jours pour pigistes, et 3-5 jours pour PME et startups) avec un accompagnement direct du fondateur et une esthétique haut de gamme.",
    reactions: 16,
  },
  {
    title: "Quelle est votre politique de paiement et le processus d'acompte ?",
    description:
      "Les projets de création web nécessitent un acompte de 50 % au démarrage, le solde de 50 % étant payable avant le lancement officiel. Chaque client reçoit une proposition écrite détaillée (portée, livrables, échéancier et coûts) avant le début des travaux.",
    reactions: 12,
  },
  {
    title: "L'hébergement web, le nom de domaine et les outils tiers sont-ils inclus ?",
    description:
      "Nos prix de forfaits couvrent le design et le développement web. L'hébergement, la réservation du nom de domaine, les budgets publicitaires et les logiciels payants représentent des coûts séparés que nous vous aidons à configurer en toute transparence.",
    reactions: 9,
  },
  {
    title: "Quelle différence entre forfaits Web Design et plans de Croissance ?",
    description:
      "Les forfaits Web Design (Starter $1,499 CAD, Business $2,499 CAD, Premium $3,999+ CAD) sont des investissements uniques. Les plans de Croissance Digitale (Growth Starter $499 CAD/mois, Growth Pro $899 CAD/mois) sont des services mensuels optionnels pour le SEO continu.",
    reactions: 14,
  },
  {
    title: "Quel forfait Web Design convient le mieux à mon entreprise ?",
    description:
      "Starter est idéal pour les entreprises ayant besoin d'au maximum 5 pages. Business ($2,499 CAD, recommandé) convient jusqu'à 10 pages avec optimisation de conversion et analytique. Premium ($3,999+ CAD) s'adresse aux projets complexes ou e-commerce.",
    reactions: 11,
  },
  {
    title: "Puis-je obtenir un devis sur mesure pour un site bilingue (FR/EN) ?",
    description:
      "Absolument ! Le développement bilingue français/anglais, les portails web spécifiques et les fonctions e-commerce sur mesure font l'objet d'un devis personnalisé adapté à vos objectifs.",
    reactions: 8,
  },
  {
    title: "Garantissez-vous des classements Google ou un volume de ventes ?",
    description:
      "JOAURA fournit un développement technique haut de gamme, des bases SEO stratégiques et une optimisation de conversion. En raison des algorithmes externes, aucun classement ou volume de ventes n'est garanti.",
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
