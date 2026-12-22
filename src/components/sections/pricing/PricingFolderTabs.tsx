import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  FileText,
  CreditCard,
  ArrowRight,
  Info,
} from "lucide-react";
import NudgeHeader from "@/components/kit/NudgeHeader";
import { useLanguage } from "@/context/language";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ServiceCategory = "web-design" | "digital-growth";

type PricingPlan = {
  id: string;
  badge?: string;
  title: string;
  price: string;
  period: string;
  description: string;
  recommended?: boolean;
  features: string[];
  buttonText: string;
  buttonHref: string;
};

export type PricingFolderTabsProps = {
  ariaLabel?: string;
  className?: string;
};

const WEB_DESIGN_PLANS_EN: PricingPlan[] = [
  {
    id: "one-page",
    title: "ONE PAGE",
    price: "Starting at $499 CAD",
    period: "one-time investment",
    description: "Ideal for landing pages, freelancers, contractors, tradespeople & single-service pros.",
    features: [
      "Custom single-page responsive design",
      "Fast 2–5 business day delivery",
      "Contact form & tap-to-call CTAs",
      "Basic on-page SEO setup",
      "Sub-1s speed optimization",
      "Mobile & desktop responsive",
    ],
    buttonText: "Choose One Page",
    buttonHref: "#contact",
  },
  {
    id: "starter",
    title: "STARTER",
    price: "Starting at $899 CAD",
    period: "one-time investment",
    description: "For small businesses & local service pros needing a clean multi-page presence.",
    features: [
      "Up to 5 custom-designed pages",
      "Fast 2–5 business day delivery",
      "Contact & lead capture forms",
      "Basic on-page SEO & meta setup",
      "Performance & speed optimization",
      "Website launch & domain setup",
    ],
    buttonText: "Choose Starter",
    buttonHref: "#contact",
  },
  {
    id: "business",
    badge: "MOST POPULAR",
    recommended: true,
    title: "BUSINESS",
    price: "Starting at $1,499 CAD",
    period: "one-time investment",
    description: "For growing businesses, local services, restaurants & startups wanting high conversion.",
    features: [
      "Up to 10 custom-designed pages",
      "Everything in Starter",
      "Advanced design & micro-interactions",
      "Lead generation & booking integration",
      "Enhanced SEO & Google Business setup",
      "Analytics & conversion tracking",
      "Bilingual ready (EN/FR)",
    ],
    buttonText: "Choose Business",
    buttonHref: "#contact",
  },
  {
    id: "custom",
    badge: "TAILORED SCOPE",
    title: "CUSTOM",
    price: "Starting at $1,999 CAD",
    period: "tailored investment",
    description: "For businesses requiring tailored web apps, e-commerce, or complex custom functionality.",
    features: [
      "Custom website design & development",
      "E-commerce store or advanced setup",
      "Custom interactions & animations",
      "Tailored integrations & API setup",
      "Performance & SEO optimization",
      "1-on-1 strategy sprint with founder",
    ],
    buttonText: "Request Custom Quote",
    buttonHref: "#contact",
  },
];

const WEB_DESIGN_PLANS_FR: PricingPlan[] = [
  {
    id: "one-page",
    title: "ONE PAGE",
    price: "À partir de $499 CAD",
    period: "investissement unique",
    description: "Idéal pour landing pages, pigistes, artisans, entrepreneurs et services locaux.",
    features: [
      "Page unique sur mesure et adaptative",
      "Livraison rapide en 2–5 jours ouvrables",
      "Formulaire de contact & appels directs",
      "Configuration SEO de base",
      "Optimisation de vitesse ultra-rapide",
      "Adapté mobile et ordinateur",
    ],
    buttonText: "Choisir One Page",
    buttonHref: "#contact",
  },
  {
    id: "starter",
    title: "STARTER",
    price: "À partir de $899 CAD",
    period: "investissement unique",
    description: "Pour PME et professionnels ayant besoin d'une présence web multi-pages professionnelle.",
    features: [
      "Jusqu'à 5 pages sur mesure",
      "Livraison rapide en 2–5 jours ouvrables",
      "Formulaires de contact et capture de leads",
      "Configuration SEO de base et balises",
      "Optimisation de la performance web",
      "Lancement du site & nom de domaine",
    ],
    buttonText: "Choisir Starter",
    buttonHref: "#contact",
  },
  {
    id: "business",
    badge: "LE PLUS POPULAIRE",
    recommended: true,
    title: "BUSINESS",
    price: "À partir de $1,499 CAD",
    period: "investissement unique",
    description: "Pour PME en croissance, restaurants, services et startups visant une forte conversion.",
    features: [
      "Jusqu'à 10 pages sur mesure",
      "Tout ce qui est inclus dans Starter",
      "Design et micro-interactions avancées",
      "Optimisation de génération de leads & RDV",
      "Bases SEO renforcées & Google Business",
      "Intégration analytique & suivi",
      "Prêt pour architecture bilingue (FR/EN)",
    ],
    buttonText: "Choisir Business",
    buttonHref: "#contact",
  },
  {
    id: "custom",
    badge: "SUR MESURE",
    title: "CUSTOM",
    price: "À partir de $1,999 CAD",
    period: "projet personnalisé",
    description: "Pour entreprises nécessitant une boutique e-commerce, des applis sur mesure ou des fonctions avancées.",
    features: [
      "Design et développement web sur mesure",
      "Boutique e-commerce ou vitrine avancée",
      "Interactions et animations sur mesure",
      "Intégrations & connexions API sur mesure",
      "Performance et SEO avancés",
      "Sprint stratégique 1-on-1 avec le fondateur",
    ],
    buttonText: "Demander un devis sur mesure",
    buttonHref: "#contact",
  },
];

const DIGITAL_GROWTH_PLANS_EN: PricingPlan[] = [
  {
    id: "growth-starter",
    title: "GROWTH STARTER",
    price: "Optional Add-on",
    period: "monthly service",
    description: "Essential recurring digital growth & local search foundation.",
    features: [
      "SEO monitoring and improvements",
      "Local SEO foundations",
      "Google Business Profile optimization",
      "Website performance monitoring",
      "Monthly progress report",
    ],
    buttonText: "Choose This Plan",
    buttonHref: "#contact",
  },
  {
    id: "growth-pro",
    badge: "RECOMMENDED",
    recommended: true,
    title: "GROWTH PRO",
    price: "Optional Add-on",
    period: "monthly service",
    description: "Comprehensive monthly growth, content tuning & conversion engine.",
    features: [
      "Everything in Growth Starter",
      "Ongoing SEO improvements",
      "Content and website optimization",
      "Conversion rate optimization",
      "Competitor and keyword monitoring",
      "Monthly performance reporting",
      "Strategic growth recommendations",
    ],
    buttonText: "Choose Growth Pro",
    buttonHref: "#contact",
  },
  {
    id: "custom-growth",
    badge: "ENTERPRISE",
    title: "CUSTOM GROWTH",
    price: "Custom Scope",
    period: "monthly service",
    description: "Tailored recurring growth strategies for complex market expansion.",
    features: [
      "Custom multi-channel growth roadmap",
      "Advanced keyword & market expansion",
      "Tailored conversion rate optimization",
      "Dedicated monthly strategy calls",
      "Priority technical support & audits",
    ],
    buttonText: "Request a Custom Quote",
    buttonHref: "#contact",
  },
];

const DIGITAL_GROWTH_PLANS_FR: PricingPlan[] = [
  {
    id: "growth-starter",
    title: "GROWTH STARTER",
    price: "Option Mensuelle",
    period: "service mensuel",
    description: "Base mensuelle essentielle de croissance et référencement local.",
    features: [
      "Suivi et améliorations SEO",
      "Bases du SEO local",
      "Optimisation de la fiche Google Business",
      "Surveillance des performances du site",
      "Rapport de progrès mensuel",
    ],
    buttonText: "Choisir ce plan",
    buttonHref: "#contact",
  },
  {
    id: "growth-pro",
    badge: "RECOMMANDÉ",
    recommended: true,
    title: "GROWTH PRO",
    price: "Option Mensuelle",
    period: "service mensuel",
    description: "Moteur complet de croissance, optimisation de contenu et conversion.",
    features: [
      "Tout ce qui est inclus dans Growth Starter",
      "Améliorations SEO continues",
      "Optimisation du contenu et du site",
      "Optimisation du taux de conversion (CRO)",
      "Suivi de la concurrence et des mots-clés",
      "Rapports de performance mensuels",
      "Recommandations stratégiques de croissance",
    ],
    buttonText: "Choisir Growth Pro",
    buttonHref: "#contact",
  },
  {
    id: "custom-growth",
    badge: "SUR MESURE",
    title: "CROISSANCE SUR MESURE",
    price: "Devis CAD",
    period: "/ mois",
    description: "Stratégies mensuelles personnalisées pour expansion avancée.",
    features: [
      "Feuille de route de croissance sur mesure",
      "Mots-clés avancés et expansion marché",
      "Optimisation personnalisée des conversions",
      "Appels de suivi stratégiques mensuels",
      "Support technique et audits prioritaires",
    ],
    buttonText: "Demander un devis",
    buttonHref: "#contact",
  },
];

export default function PricingFolderTabs({
  ariaLabel,
  className,
}: PricingFolderTabsProps) {
  const { lang } = useLanguage();
  const reduce = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("web-design");

  const text = {
    en: {
      note: "TRANSPARENT CAD PRICING",
      title: "Simple, Value-Focused Investment",
      description:
        "Clear CAD pricing with zero hidden fees. Choose between one-time website development packages or recurring monthly digital growth plans.",
      tabWebDesign: "Web Design Packages",
      tabWebDesignSub: "One-Time Development",
      tabGrowth: "Digital Growth Plans",
      tabGrowthSub: "Monthly Recurring",
      taxDisclaimer: "All prices are in Canadian Dollars (CAD) and exclude applicable taxes.",
      depositTitle: "50% Deposit & Payment Terms",
      depositDesc:
        "Website projects require a 50% deposit to begin, with the remaining balance due before official launch. Monthly growth plans are billed separately.",
      proposalTitle: "Written Proposal Guarantee",
      proposalDesc:
        "Every client receives a comprehensive written proposal detailing exact scope, deliverables, timeline, and costs before work starts.",
      thirdPartyTitle: "Hosting & Third-Party Costs",
      thirdPartyDesc:
        "Hosting, domain registration, advertising budgets, paid software, and third-party tools may incur separate costs.",
      addonsTitle: "Bilingual & Custom Functionality",
      addonsDesc:
        "Bilingual (EN/FR) development, e-commerce stores, and complex custom integrations can be quoted separately.",
      disclaimerTitle: "Strategic Execution Disclaimer",
      disclaimerDesc:
        "JOAURA delivers high-quality code and strategic optimization. No specific search engine rankings, web traffic, or sales volume are guaranteed.",
      customQuoteTitle: "Need a tailored solution?",
      customQuoteDesc: "Have unique requirements or a multi-phase project? We build custom scope proposals tailored to your goals.",
      customQuoteBtn: "Request a Custom Quote",
    },
    fr: {
      note: "TARIFICATION CLAIRE EN CAD",
      title: "Investissement Simple et Transparent",
      description:
        "Prix clairs en CAD sans aucun frais caché. Choisissez entre nos forfaits uniques de création web et nos plans mensuels de croissance.",
      tabWebDesign: "Forfaits Conception Web",
      tabWebDesignSub: "Investissement Unique",
      tabGrowth: "Plans de Croissance Digitale",
      tabGrowthSub: "Mensuel Récurrent",
      taxDisclaimer: "Tous les prix sont en dollars canadiens (CAD), taxes applicables en sus.",
      depositTitle: "Acompte de 50 % et Modalités",
      depositDesc:
        "Les projets web nécessitent un acompte de 50 % pour débuter, le solde étant payable avant le lancement officiel. Les forfaits mensuels sont facturés séparément.",
      proposalTitle: "Garantie de Proposition Écrite",
      proposalDesc:
        "Chaque client reçoit une proposition écrite détaillée précisant la portée exacte, les livrables, l'échéancier et les coûts avant le début des travaux.",
      thirdPartyTitle: "Hébergement et Frais Tiers",
      thirdPartyDesc:
        "L'hébergement, le nom de domaine, les budgets publicitaires et les logiciels payants peuvent engendrer des frais séparés.",
      addonsTitle: "Options Bilingues et Sur Mesure",
      addonsDesc:
        "Le développement bilingue (FR/EN), la boutique e-commerce et les fonctionnalités complexes font l'objet de devis sur mesure.",
      disclaimerTitle: "Avis d'Exécution Stratégique",
      disclaimerDesc:
        "JOAURA garantit un travail technique et stratégique de haute qualité. Aucun classement spécifique sur Google ou volume de ventes n'est garanti.",
      customQuoteTitle: "Besoin d'une solution sur mesure ?",
      customQuoteDesc: "Vos besoins dépassent nos forfaits standard ? Nous élaborons un devis personnalisé adapté à vos objectifs.",
      customQuoteBtn: "Demander un devis sur mesure",
    },
  }[lang];

  const webPlans = lang === "fr" ? WEB_DESIGN_PLANS_FR : WEB_DESIGN_PLANS_EN;
  const growthPlans = lang === "fr" ? DIGITAL_GROWTH_PLANS_FR : DIGITAL_GROWTH_PLANS_EN;
  const activePlans = activeCategory === "web-design" ? webPlans : growthPlans;

  return (
    <section
      aria-label={ariaLabel ?? text.title}
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        <NudgeHeader
          note={text.note}
          title={text.title}
          description={text.description}
        />

        {/* Category Switcher Tabs */}
        <div className="mt-10 flex flex-col items-center">
          <div className="inline-flex gap-2 p-1.5 border border-border bg-card/80 backdrop-blur-sm rounded-[var(--radius-card)]">
            <button
              type="button"
              onClick={() => setActiveCategory("web-design")}
              className={cn(
                "flex items-center gap-2 px-5 py-2.5 text-xs font-[family-name:var(--font-label)] uppercase tracking-wider transition-all duration-200",
                activeCategory === "web-design"
                  ? "btn-primary"
                  : "btn-secondary"
              )}
            >
              <span className="btn-label">1. {text.tabWebDesign}</span>
              <span className="hidden sm:inline text-[0.7rem] opacity-75">({text.tabWebDesignSub})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory("digital-growth")}
              className={cn(
                "flex items-center gap-2 px-5 py-2.5 text-xs font-[family-name:var(--font-label)] uppercase tracking-wider transition-all duration-200",
                activeCategory === "digital-growth"
                  ? "btn-primary"
                  : "btn-secondary"
              )}
            >
              <span className="btn-label">2. {text.tabGrowth}</span>
              <span className="hidden sm:inline text-[0.7rem] opacity-75">({text.tabGrowthSub})</span>
            </button>
          </div>

          <p className="mt-4 font-[family-name:var(--font-label)] text-xs text-muted-foreground flex items-center gap-1.5 text-center max-w-2xl">
            <Info className="h-3.5 w-3.5 text-accent shrink-0" />
            <span>
              {lang === "fr"
                ? "Tous les prix sont en CAD (taxes en sus). Délai standard de livraison de 2 à 5 jours ouvrables pour projets éligibles, débutant une fois le contenu, les éléments et le paiement reçus. Les projets complexes peuvent nécessiter un délai supplémentaire."
                : "All prices in CAD (taxes extra). Standard delivery timeframe: 2–5 business days for eligible website projects, beginning once all required content, assets, info, and payment are received. Complex projects may require additional time."}
            </span>
          </p>
        </div>

        {/* Category Cards Grid */}
        <div className={cn(
          "mt-12 grid grid-cols-1 gap-6 items-stretch",
          activePlans.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"
        )}>
          {activePlans.map((plan, index) => {
            const isRec = plan.recommended;
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={reduce ? { duration: 0 } : { duration: 0.35, delay: index * 0.08 }}
                className={cn(
                  "relative flex flex-col rounded-[var(--radius-card)] p-6 sm:p-8 transition-all duration-300",
                  isRec
                    ? "bg-secondary text-secondary-foreground shadow-xl ring-1 ring-border scale-[1.02] lg:-translate-y-2 z-10"
                    : "bg-card text-card-foreground border border-border/80 shadow-md hover:border-border"
                )}
              >
                {/* Recommended / Badge Ribbon */}
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 px-3.5 py-1 font-[family-name:var(--font-label)] text-xs uppercase tracking-wider shadow-sm",
                        isRec
                          ? "bg-foreground text-background"
                          : "bg-muted text-muted-foreground border border-border"
                      )}
                    >
                      {isRec && <Sparkles className="h-3 w-3 fill-current text-amber-400" />}
                      {plan.badge}
                    </span>
                  </div>
                )}

                {/* Card Title & Subtitle */}
                <div className="pt-2">
                  <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold tracking-tight">
                    {plan.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed min-h-[40px]">
                    {plan.description}
                  </p>
                </div>

                {/* Price Display */}
                <div className="my-6 border-y border-border/60 py-4">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="font-[family-name:var(--font-label)] text-2xl sm:text-3xl font-extrabold tracking-tight">
                      {plan.price}
                    </span>
                    <span className="font-[family-name:var(--font-label)] text-xs uppercase text-muted-foreground">
                      {plan.period}
                    </span>
                  </div>
                </div>

                {/* Deliverables List */}
                <div className="flex-1">
                  <p className="font-[family-name:var(--font-label)] text-xs uppercase tracking-wider text-muted-foreground mb-3 font-semibold">
                    {lang === "fr" ? "Livrables inclus :" : "Included Deliverables:"}
                  </p>
                  <ul className="space-y-2.5">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-sm leading-snug">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action CTA Button */}
                <div className="mt-8 pt-4">
                  <a
                    href={plan.buttonHref}
                    className={cn(
                      "group flex w-full items-center justify-center gap-2 transition-all duration-200",
                      isRec ? "btn-primary" : "btn-secondary"
                    )}
                  >
                    <span className="btn-label">{plan.buttonText}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Custom Quote Banner */}
        <div className="mt-12 rounded-[var(--radius-card)] border border-border bg-card/70 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div>
            <h4 className="font-[family-name:var(--font-heading)] text-lg font-bold flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-500" />
              {text.customQuoteTitle}
            </h4>
            <p className="mt-1 text-sm text-muted-foreground max-w-2xl leading-relaxed">
              {text.customQuoteDesc}
            </p>
          </div>
          <a
            href="#contact"
            className="btn-primary shrink-0 group flex items-center gap-2"
          >
            <span className="btn-label">{text.customQuoteBtn}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Payment Policy & Transparency Breakdown */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="rounded-[var(--radius-card)] border border-border bg-card p-6 flex flex-col gap-2 shadow-sm">
            <div className="flex items-center gap-2.5 text-foreground font-semibold font-[family-name:var(--font-heading)]">
              <CreditCard className="h-5 w-5 text-accent" />
              <span>{text.depositTitle}</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mt-1">
              {text.depositDesc}
            </p>
          </div>

          <div className="rounded-[var(--radius-card)] border border-border bg-card p-6 flex flex-col gap-2 shadow-sm">
            <div className="flex items-center gap-2.5 text-foreground font-semibold font-[family-name:var(--font-heading)]">
              <FileText className="h-5 w-5 text-accent" />
              <span>{text.proposalTitle}</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mt-1">
              {text.proposalDesc}
            </p>
          </div>

          <div className="rounded-[var(--radius-card)] border border-border bg-card p-6 flex flex-col gap-2 shadow-sm">
            <div className="flex items-center gap-2.5 text-foreground font-semibold font-[family-name:var(--font-heading)]">
              <ShieldCheck className="h-5 w-5 text-accent" />
              <span>{text.thirdPartyTitle}</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mt-1">
              {text.thirdPartyDesc}
            </p>
          </div>
        </div>

        {/* Disclaimers Footer Bar */}
        <div className="mt-6 rounded-[var(--radius-card)] bg-secondary/30 border border-border/70 p-4 text-xs text-muted-foreground space-y-2">
          <p className="leading-relaxed">
            <strong className="text-foreground">{text.addonsTitle}:</strong> {text.addonsDesc}
          </p>
          <p className="leading-relaxed">
            <strong className="text-foreground">{text.disclaimerTitle}:</strong> {text.disclaimerDesc}
          </p>
        </div>
      </div>
    </section>
  );
}
