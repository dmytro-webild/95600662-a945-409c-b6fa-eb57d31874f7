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
    tag: "WEB DESIGN",
    title: "Web Design & Development",
    description:
      "Custom business websites, landing pages, mobile-first responsive architecture, performance optimization, and SEO-friendly foundations.",
    tags: [
      "Custom Websites",
      "Landing Pages",
      "Mobile-First",
      "SEO Foundations",
      "Speed Optimization",
      "Conversion UI",
    ],
    href: "#pricing",
    buttonText: "View Web Packages",
  },
  {
    tag: "E-COMMERCE",
    title: "E-Commerce & Online Stores",
    description:
      "High-converting online stores, seamless checkout flows, custom product showcases, secure payment integration, and inventory management.",
    tags: [
      "Online Stores",
      "Payment Gateways",
      "Product Showcases",
      "Checkout Optimization",
      "Inventory Sync",
      "Mobile Shopping",
    ],
    href: "#pricing",
    buttonText: "View E-Commerce Plans",
  },
  {
    tag: "DIGITAL GROWTH",
    title: "Digital Growth & Local SEO",
    description:
      "Search engine optimization, Google Business Profile tuning, local search dominance, conversion rate optimization, and ongoing analytics monitoring.",
    tags: [
      "Search Engine Optimization",
      "Local SEO Dominance",
      "Google Business Profile",
      "Conversion Optimization",
      "Analytics Monitoring",
      "Ongoing Tuning",
    ],
    href: "#pricing",
    buttonText: "View Growth Plans",
  },
  {
    tag: "FULL PACKAGE",
    title: "Full Package All-in-One",
    description:
      "The complete end-to-end digital growth package combining custom web design, e-commerce capability, local SEO strategy, and dedicated 1-on-1 support.",
    tags: [
      "End-to-End Solution",
      "Web + E-Commerce",
      "Local SEO Strategy",
      "Priority 1-on-1 Support",
      "Continuous Optimization",
      "Turnkey Launch",
    ],
    href: "#contact",
    buttonText: "Get Full Package Quote",
  },
];

const ITEMS_FR: ExpandingCardItem[] = [
  {
    tag: "CONCEPTION WEB",
    title: "Conception Web & Développement",
    description:
      "Sites web d'affaires sur mesure, pages d'atterrissage, architecture mobile-first, performance web et bases SEO.",
    tags: [
      "Sites Sur Mesure",
      "Pages d'Atterrissage",
      "Mobile-First",
      "Bases SEO",
      "Optimisation Vitesse",
      "UI Conversion",
    ],
    href: "#pricing",
    buttonText: "Voir les Forfaits Web",
  },
  {
    tag: "E-COMMERCE",
    title: "E-Commerce & Boutiques en Ligne",
    description:
      "Boutiques en ligne hautement convertissantes, tunnels d'achat fluidifiés, paiements sécurisés et gestion de catalogue.",
    tags: [
      "Boutiques en Ligne",
      "Paiements Sécurisés",
      "Vitrine Produits",
      "Tunnels d'Achat",
      "Synchronisation Catalogues",
      "Mobile Shopping",
    ],
    href: "#pricing",
    buttonText: "Voir Offres E-Commerce",
  },
  {
    tag: "CROISSANCE DIGITALE",
    title: "Croissance Digitale & SEO Local",
    description:
      "Référencement naturel, SEO local, visibilité Google Business Profile, optimisation des conversions et suivi analytique continu.",
    tags: [
      "Référencement SEO",
      "SEO Local Google",
      "Fiche Google Business",
      "Optimisation Conversion",
      "Suivi Analytique",
      "Ajustements Continues",
    ],
    href: "#pricing",
    buttonText: "Voir les Plans Croissance",
  },
  {
    tag: "FORFAIT COMPLET",
    title: "Forfait Complet Tout-en-Un",
    description:
      "La solution globale combinant design web sur mesure, e-commerce, stratégie de croissance SEO locale et accompagnement 1-on-1 dédié.",
    tags: [
      "Solution Clé en Main",
      "Web + E-Commerce",
      "Stratégie Croissance & SEO",
      "Support Dédié 1-on-1",
      "Optimisation Continue",
      "Lancement Clé en Main",
    ],
    href: "#contact",
    buttonText: "Devis Forfait Complet",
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
