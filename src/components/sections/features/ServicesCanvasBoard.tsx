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
      "Custom business websites, landing pages, e-commerce, redesigns, mobile-first development, website performance, and SEO-friendly foundations.",
    tags: [
      "Custom Websites",
      "Landing Pages",
      "E-Commerce",
      "Redesigns",
      "Mobile-First",
      "SEO Foundations",
      "Speed Optimization",
    ],
    href: "#pricing",
    buttonText: "View Web Packages",
  },
  {
    tag: "DIGITAL GROWTH",
    title: "Digital Growth & Local SEO",
    description:
      "Search engine optimization, local SEO, online visibility, conversion optimization, analytics, performance monitoring, and ongoing website improvements.",
    tags: [
      "Search Engine Optimization",
      "Local SEO Foundations",
      "Google Business Profile",
      "Conversion Optimization",
      "Analytics Monitoring",
      "Ongoing Improvements",
    ],
    href: "#pricing",
    buttonText: "View Growth Plans",
  },
];

const ITEMS_FR: ExpandingCardItem[] = [
  {
    tag: "CONCEPTION WEB",
    title: "Conception Web & Développement",
    description:
      "Sites web d'affaires sur mesure, pages d'atterrissage, e-commerce, refontes, développement mobile-first, performance web et bases SEO.",
    tags: [
      "Sites Sur Mesure",
      "Pages d'Atterrissage",
      "E-Commerce",
      "Refontes",
      "Mobile-First",
      "Bases SEO",
      "Optimisation Vitesse",
    ],
    href: "#pricing",
    buttonText: "Voir les Forfaits Web",
  },
  {
    tag: "CROISSANCE DIGITALE",
    title: "Croissance Digitale & SEO Local",
    description:
      "Référencement naturel, SEO local, visibilité en ligne, optimisation des conversions, analytique, suivi de performance et améliorations continues.",
    tags: [
      "Référencement SEO",
      "Bases SEO Local",
      "Fiche Google Business",
      "Optimisation Conversion",
      "Suivi Analytique",
      "Améliorations Continues",
    ],
    href: "#pricing",
    buttonText: "Voir les Plans Croissance",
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

  const defaultLabel = lang === "fr" ? "NOS 2 SERVICES CLÉS" : "OUR 2 CORE SERVICES";
  const defaultTitle = lang === "fr" ? "Conception Web & Croissance Digitale" : "Web Design & Digital Growth";
  const defaultDesc =
    lang === "fr"
      ? "Nous nous concentrons exclusivement sur deux services clés pour offrir des résultats exceptionnels aux entreprises ambitieuses."
      : "We focus exclusively on two core specialized services to deliver exceptional, high-converting digital results.";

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
