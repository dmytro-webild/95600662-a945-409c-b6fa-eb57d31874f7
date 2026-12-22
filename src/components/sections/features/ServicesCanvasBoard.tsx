import ParticleBento, { type ParticleBentoItem } from "@/components/showcase/ParticleBento";
import { useLanguage } from "@/context/language";

type ServicesCanvasBoardProps = {
  note?: string;
  title?: string;
  description?: string;
  items?: ParticleBentoItem[];
  ariaLabel?: string;
  className?: string;
};

const ITEMS_EN: ParticleBentoItem[] = [
  {
    title: "Web Design & Development",
    description: "Custom business websites, landing pages, e-commerce, redesigns, mobile-first responsive architecture & website performance built to convert.",
    tags: ["Custom Sites", "Landing Pages", "Redesigns", "Mobile-First", "SEO Foundation"],
    shape: "screen",
    href: "#contact",
  },
  {
    title: "Digital Growth & Local SEO",
    description: "Search engine optimization, Quebec local SEO, online visibility, conversion optimization, analytics & ongoing performance monitoring.",
    tags: ["Organic SEO", "Local SEO", "CRO Tuning", "Analytics", "Quebec Reach"],
    shape: "chart",
    href: "#contact",
  },
  {
    title: "E-Commerce & Online Stores",
    description: "High-converting online storefronts engineered for effortless checkout, payment integration, and mobile user experience.",
    tags: ["Online Stores", "Payment Setup", "UX Design", "Conversions"],
    shape: "bag",
    href: "#contact",
  },
  {
    title: "Website Speed & Tech Audits",
    description: "Deep speed tuning, code optimization, security reinforcement, and clean maintainable technical foundations.",
    tags: ["Speed Audits", "Code Tuning", "Core Vitals", "Security"],
    shape: "code",
    href: "#contact",
  },
  {
    title: "Brand Strategy & UX Identity",
    description: "Editorial visual direction, brand messaging clarity, custom component design, and distinctive web identity.",
    tags: ["Visual Identity", "UI/UX Design", "Wireframing", "Brand Voice"],
    shape: "pen",
    href: "#contact",
  },
  {
    title: "Montreal & Quebec Search Reach",
    description: "Localized French & English Search optimization driving qualified business inquiries across Montreal and Quebec.",
    tags: ["Bilingual SEO", "Google Business", "Quebec Market", "Lead Capture"],
    shape: "globe",
    href: "#contact",
  },
];

const ITEMS_FR: ParticleBentoItem[] = [
  {
    title: "Conception Web & Développement",
    description: "Sites web d'affaires sur mesure, pages de vente, e-commerce, refontes, architecture mobile-first et performance web.",
    tags: ["Sites Sur Mesure", "Pages de Vente", "Refontes", "Mobile-First", "Base SEO"],
    shape: "screen",
    href: "#contact",
  },
  {
    title: "Croissance Numérique & SEO Local",
    description: "Référencement naturel (SEO), SEO local au Québec, visibilité en ligne, optimisation de la conversion et analyse de performance.",
    tags: ["SEO Organique", "SEO Local", "Optimisation CRO", "Analytique", "Marché Québec"],
    shape: "chart",
    href: "#contact",
  },
  {
    title: "E-Commerce & Boutiques en Ligne",
    description: "Boutiques en ligne performantes conçues pour un paiement fluide, l'intégration des règlements et l'expérience mobile.",
    tags: ["Boutiques Web", "Paiement Sécurisé", "Design UX", "Conversions"],
    shape: "bag",
    href: "#contact",
  },
  {
    title: "Vitesse Web & Audits Techniques",
    description: "Optimisation rapide de la vitesse, nettoyage de code, renforcement de la sécurité et bases techniques pérennes.",
    tags: ["Audit Vitesse", "Code Optimal", "Core Vitals", "Sécurité"],
    shape: "code",
    href: "#contact",
  },
  {
    title: "Stratégie de Marque & Identité UX",
    description: "Direction visuelle éditoriale, clarté du message de marque, création de composants sur mesure et identité web unique.",
    tags: ["Identité Visuelle", "Design UI/UX", "Maquettes", "Image de Marque"],
    shape: "pen",
    href: "#contact",
  },
  {
    title: "Portée Web Montréal & Québec",
    description: "Optimisation de recherche bilingue (français/anglais) générant des demandes de devis qualifiées dans tout le Québec.",
    tags: ["SEO Bilingue", "Fiche Google", "Marché Québécois", "Capture de Leads"],
    shape: "globe",
    href: "#contact",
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

  const defaultLabel = lang === "fr" ? "NOS COMPÉTENCES CLÉS" : "CORE CAPABILITIES";
  const defaultTitle = lang === "fr" ? "Services Web & Croissance Numérique" : "Our Specialized Services";
  const defaultDesc =
    lang === "fr"
      ? "Nous concevons des expériences web sur mesure axées sur la génération de prospects, la vitesse, le SEO local au Québec et des résultats mesurables."
      : "We build custom digital experiences engineered for lead generation, speed, local Quebec SEO, and measurable business growth.";

  const activeItems = items ?? (lang === "fr" ? ITEMS_FR : ITEMS_EN);

  return (
    <ParticleBento
      label={note ?? defaultLabel}
      title={title ?? defaultTitle}
      description={description ?? defaultDesc}
      items={activeItems}
      primaryButton={{
        text: lang === "fr" ? "Démarrer un projet" : "Start Project",
        href: "#contact",
      }}
      ariaLabel={ariaLabel}
      className={className}
    />
  );
};

export default ServicesCanvasBoard;
