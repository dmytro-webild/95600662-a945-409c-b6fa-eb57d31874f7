import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import NudgeHeader from "@/components/kit/NudgeHeader";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";
import { useLanguage } from "@/context/language";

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
  ariaLabel?: string;
  className?: string;
};

const BULLETS = ["bg-secondary", "bg-[var(--tint-1)]", "bg-[var(--tint-3)]", "bg-accent"];

const PLANS_EN: Plan[] = [
  {
    label: "Package 01",
    title: "Essentials Website",
    price: "Custom CAD Quote",
    period: "one-time investment",
    description: "Ideal for small businesses and local service providers needing a modern, high-converting digital presence.",
    features: [
      "Custom 1-3 Page Website",
      "Mobile-First Responsive Layout",
      "Local SEO Foundation",
      "Contact Inquiry Lead Form",
      "Ultra-Fast Load Performance",
      "1-on-1 Founder Direct Support",
    ],
    button: { text: "Start Essentials", href: "#contact" },
  },
  {
    label: "Package 02 • Recommended",
    title: "Professional Growth",
    price: "Growth CAD Quote",
    period: "one-time investment",
    description: "Complete digital growth engine for established businesses wanting to dominate their local Quebec market.",
    features: [
      "Up to 8 Custom Web Pages",
      "Advanced Local SEO & Keywords",
      "Conversion Rate Optimization",
      "Content Architecture & Copy Polish",
      "Google Business & Analytics Setup",
      "Post-Launch Technical Training",
    ],
    button: { text: "Start Growth Plan", href: "#contact" },
  },
  {
    label: "Package 03",
    title: "Custom E-Commerce",
    price: "Custom CAD",
    period: "tailored quote",
    description: "Tailored online store or custom digital platform built for scale, seamless checkout, and recurring revenue.",
    features: [
      "Custom Online Storefront",
      "Payment & Inventory Integration",
      "Mobile Checkout Tuning",
      "Bilingual EN/FR Store Architecture",
      "Custom Features & Integrations",
      "Priority Ongoing Support",
    ],
    button: { text: "Request Custom Quote", href: "#contact" },
  },
];

const PLANS_FR: Plan[] = [
  {
    label: "Forfait 01",
    title: "Site Essentiel",
    price: "Devis CAD Sur Mesure",
    period: "frais uniques",
    description: "Parfait pour les petites entreprises et professionnels locaux souhaitant une présence web moderne et efficace.",
    features: [
      "Site web sur mesure 1 à 3 pages",
      "Conception Responsive Mobile-First",
      "Base de Référencement Local (SEO)",
      "Formulaire de Capture de Contacts",
      "Vitesse de chargement ultra-rapide",
      "Support direct avec le fondateur",
    ],
    button: { text: "Démarrer l'Essentiel", href: "#contact" },
  },
  {
    label: "Forfait 02 • Recommandé",
    title: "Croissance Professionnelle",
    price: "Forfait Croissance CAD",
    period: "frais uniques",
    description: "Moteur de croissance complet pour entreprises établies cherchant à capturer plus de clients au Québec.",
    features: [
      "Jusqu'à 8 pages web sur mesure",
      "SEO Local Avancé & Mots-clés",
      "Optimisation des taux de conversion",
      "Rédaction & Architecture de contenu",
      "Configuration Google Business & Analytics",
      "Formation et accompagnement post-lancement",
    ],
    button: { text: "Choisir la Croissance", href: "#contact" },
  },
  {
    label: "Forfait 03",
    title: "E-Commerce Sur Mesure",
    price: "Sur Devis CAD",
    period: "sur devis",
    description: "Boutique en ligne personnalisée ou application web conçue pour l'évolutivité et le paiement sécurisé.",
    features: [
      "Boutique en ligne sur mesure",
      "Intégration paiements & inventaire",
      "Optimisation du parcours d'achat mobile",
      "Architecture bilingue FR/EN",
      "Fonctionnalités & Intégrations clés",
      "Support prioritaire continu",
    ],
    button: { text: "Demander un Devis", href: "#contact" },
  },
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
              <p className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase leading-none">
                {plan.label ?? `Plan ${String(index + 1).padStart(2, "0")}`}
              </p>
            </div>
          </motion.div>
          <div className="flex grow flex-col bg-card p-[clamp(1.25rem,2.4vw,2rem)] text-card-foreground">
            <h3 className="font-[family-name:var(--font-body)] text-[length:var(--text-h3)] font-medium leading-[1.1] [overflow-wrap:break-word]">
              {plan.title}
            </h3>
            <div className="mt-[1rem] flex flex-wrap items-baseline gap-x-[0.4rem]">
              <p className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-h3)] font-medium leading-[1.1]">
                {plan.price}
              </p>
              {plan.period && (
                <p className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-small)] uppercase text-muted-foreground">
                  ({plan.period})
                </p>
              )}
            </div>
            {plan.description && (
              <p className="mt-[0.75rem] text-[length:var(--text-body)] leading-[1.45] text-balance text-muted-foreground">
                {plan.description}
              </p>
            )}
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
              <a href={plan.button.href ?? "#contact"} className="btn-primary mt-[1.75rem] w-full text-center">
                <p className="btn-label">{plan.button.text}</p>
              </a>
            )}
          </div>
        </div>
      </DepthTiltCard>
    </motion.div>
  );
};

const PricingFolderTabs = ({ ariaLabel, className }: PricingFolderTabsProps) => {
  const { lang } = useLanguage();

  const labels = {
    en: {
      note: "TRANSPARENT CAD PRICING",
      title: "Simple & Clear Packages",
      description: "One-time website build investments with zero hidden surprises. Optional recurring care plans available separately.",
      recurringTitle: "Optional Recurring Growth & Maintenance Services",
      recurringDesc: "Development fees above are flat one-time investments. Hosting, ongoing maintenance, and digital growth services are billed separately so you retain complete control over your operating costs.",
      recurringItems: [
        { name: "Managed High-Speed Hosting & SSL", price: "Monthly CAD Plan", desc: "Ultra-fast Canadian CDN, automated daily backups & security management." },
        { name: "Continuous Maintenance & Updates", price: "Monthly CAD Care", desc: "Regular content updates, tech audits & technical peace-of-mind." },
        { name: "Local SEO & Growth Monitoring", price: "Monthly CAD Growth", desc: "Monthly search ranking reports, local Google profile optimization & keyword growth." },
      ],
    },
    fr: {
      note: "TARIFICATION EN CAD CLAIRE",
      title: "Forfaits Simples & Transparents",
      description: "Investissements uniques de conception web sans aucune mauvaise surprise. Services mensuels d'entretien optionnels.",
      recurringTitle: "Services Mensuels d'Entretien & Croissance (Optionnels)",
      recurringDesc: "Les prix de développement ci-dessus sont des investissements uniques fixes. L'hébergement, la maintenance continue et les services SEO sont facturés séparément pour un contrôle total de votre budget.",
      recurringItems: [
        { name: "Hébergement Haute Vitesse & SSL", price: "Forfait Mensuel CAD", desc: "Serveurs ultra-rapides au Canada, sauvegardes quotidiennes & sécurité." },
        { name: "Maintenance & Mises à Jour Continu", price: "Entretien Mensuel CAD", desc: "Mises à jour régulières du contenu, audits techniques et tranquillité d'esprit." },
        { name: "Suivi SEO Local & Visibilité", price: "Suivi Mensuel CAD", desc: "Rapports mensuels de positionnement Google et optimisation SEO continue." },
      ],
    },
  };

  const l = labels[lang];
  const items = lang === "fr" ? PLANS_FR : PLANS_EN;

  return (
    <section aria-label={ariaLabel ?? l.title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <NudgeHeader note={l.note} title={l.title} description={l.description} />

        {/* Main Development Pricing Grid */}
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

        {/* Separate Recurring Costs Explanation Section */}
        <div className="mt-16 rounded-[var(--radius-card)] border border-border bg-card p-6 md:p-8 shadow-sm">
          <h4 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-medium mb-2">
            {l.recurringTitle}
          </h4>
          <p className="text-[length:var(--text-small)] text-muted-foreground mb-6 max-w-3xl leading-relaxed">
            {l.recurringDesc}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {l.recurringItems.map((item, i) => (
              <div key={i} className="flex flex-col gap-1.5 p-4 rounded-lg bg-secondary/40 border border-border">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-[family-name:var(--font-heading)] font-medium text-[length:var(--text-body)]">
                    {item.name}
                  </span>
                </div>
                <span className="font-mono text-[length:var(--text-small)] font-bold text-accent">
                  {item.price}
                </span>
                <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed mt-1">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingFolderTabs;
