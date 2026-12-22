import ExpandingQuoteCards, { type ExpandingCardItem } from "@/components/showcase/ExpandingQuoteCards";
import { useLanguage } from "@/context/language";

type ServicesCanvasBoardProps = {
  note?: string;
  title?: string;
  description?: string;
  items?: ExpandingCardItem[];
  ariaLabel?: string;
  className?: string;
};

const ITEMS_EN: ExpandingCardItem[] = [
  {
    tag: "ONE PAGE ($499 CAD)",
    title: "One Page & Landing Sites",
    description:
      "High-converting single-page websites tailored for freelancers, contractors, tradespeople, beauty pros, and local service providers.",
    tags: [
      "Starting at $499 CAD",
      "2–5 Day Delivery",
      "Tap-to-Call CTAs",
      "Mobile-First UI",
      "SEO Setup",
      "Sub-1s Speed",
    ],
    href: "#pricing",
    buttonText: "View One Page Plan",
  },
  {
    tag: "STARTER & BUSINESS ($899 - $1,499 CAD)",
    title: "Multi-Page Business Websites",
    description:
      "Complete multi-page custom web design built for small businesses, restaurants, clinics, and startups aiming for strong inquiries.",
    tags: [
      "Starter $899 CAD",
      "Business $1,499 CAD",
      "Up to 10 Pages",
      "Lead Generation",
      "Google Business Setup",
      "Bilingual EN/FR",
    ],
    href: "#pricing",
    buttonText: "View Web Packages",
  },
  {
    tag: "CUSTOM ($1,999 CAD)",
    title: "Custom & E-Commerce Web Design",
    description:
      "Advanced custom web design, online stores, tailored layouts, micro-animations, and custom API integrations with premium agency polish.",
    tags: [
      "Starting at $1,999 CAD",
      "E-Commerce Stores",
      "Custom Interactions",
      "API Integrations",
      "1-on-1 Founder Sprint",
      "Custom Scope",
    ],
    href: "#pricing",
    buttonText: "View Custom Plans",
  },
  {
    tag: "DIGITAL GROWTH",
    title: "Digital Growth & Local SEO",
    description:
      "Optional monthly recurring growth plans focusing on search engine ranking, local SEO dominance, conversion rate tuning, and performance analytics.",
    tags: [
      "Optional Monthly Add-on",
      "Growth Starter & Pro",
      "Local SEO Dominance",
      "Google Business Profile",
      "Conversion Tuning",
      "Monthly Reports",
    ],
    href: "#pricing",
    buttonText: "View Growth Services",
  },
];

const ITEMS_FR: ExpandingCardItem[] = [
  {
    tag: "ONE PAGE ($499 CAD)",
    title: "Sites One Page & Landing",
    description:
      "Sites web d'une page à forte conversion conçus pour pigistes, artisans, entrepreneurs et professionnels de services locaux.",
    tags: [
      "À partir de $499 CAD",
      "Livraison 2–5 Jours",
      "Boutons d'Appel Direct",
      "Interface Mobile-First",
      "Bases SEO",
      "Vitesse Ultra-Rapide",
    ],
    href: "#pricing",
    buttonText: "Voir Plan One Page",
  },
  {
    tag: "STARTER & BUSINESS ($899 - $1,499 CAD)",
    title: "Sites Web d'Affaires Multi-Pages",
    description:
      "Sites web multi-pages complets sur mesure pour PME, restaurants, cliniques et startups ciblant la génération de prospects.",
    tags: [
      "Starter $899 CAD",
      "Business $1,499 CAD",
      "Jusqu'à 10 Pages",
      "Capture de Leads",
      "Fiche Google Business",
      "Architecture Bilingue",
    ],
    href: "#pricing",
    buttonText: "Voir les Forfaits Web",
  },
  {
    tag: "CUSTOM ($1,999 CAD)",
    title: "Web Sur Mesure & E-Commerce",
    description:
      "Conception web avancée sur mesure, boutiques en ligne, micro-interactions et intégrations avec la finition visuelle d'une agence haut de gamme.",
    tags: [
      "À partir de $1,999 CAD",
      "Boutiques E-Commerce",
      "Interactions Sur Mesure",
      "Intégrations API",
      "Sprint 1-on-1 Fondateur",
      "Devis Personnalisé",
    ],
    href: "#pricing",
    buttonText: "Voir Offres Sur Mesure",
  },
  {
    tag: "CROISSANCE DIGITALE",
    title: "Croissance Digitale & SEO Local",
    description:
      "Plans mensuels optionnels de croissance axés sur le référencement Google, le SEO local, l'optimisation de conversion et le suivi analytique.",
    tags: [
      "Option Mensuelle",
      "Growth Starter & Pro",
      "SEO Local Google",
      "Google Business Profile",
      "Optimisation Conversion",
      "Rapports Mensuels",
    ],
    href: "#pricing",
    buttonText: "Voir Services Croissance",
  },
];

const ServicesCanvasBoard = ({
  note,
  title,
  description,
  items,
  ariaLabel,
  className,
}: ServicesCanvasBoardProps) => {
  const { lang } = useLanguage();

  const defaultLabel = lang === "fr" ? "NOS 4 SERVICES CLÉS" : "OUR 4 CORE SERVICES";
  const defaultTitle =
    lang === "fr"
      ? "Web Design, E-Commerce, Croissance Digitale & Forfait Complet"
      : "Web Design, E-Commerce, Digital Growth & Full Package";
  const defaultDesc =
    lang === "fr"
      ? "Nous proposons 4 piliers de services spécialisés conçus pour établir votre autorité et accélérer la croissance de votre entreprise."
      : "We provide 4 specialized service pillars engineered to establish authority, drive conversion, and accelerate business growth.";

  const activeItems = items ?? (lang === "fr" ? ITEMS_FR : ITEMS_EN);

  return (
    <ExpandingQuoteCards
      headerNote={note ?? defaultLabel}
      headerTitle={title ?? defaultTitle}
      headerDescription={description ?? defaultDesc}
      items={activeItems}
      ariaLabel={ariaLabel ?? defaultTitle}
      className={className}
    />
  );
};

export default ServicesCanvasBoard;
