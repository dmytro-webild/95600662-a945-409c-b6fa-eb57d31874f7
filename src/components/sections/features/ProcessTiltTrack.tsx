import AlternatingStatRows, { type AlternatingStatRowsItem } from "@/components/showcase/AlternatingStatRows";
import { useLanguage } from "@/context/language";

type ProcessTiltTrackProps = {
  note?: string;
  title?: string;
  description?: string;
  items?: AlternatingStatRowsItem[];
  ariaLabel?: string;
  className?: string;
};

const ITEMS_EN: AlternatingStatRowsItem[] = [
  {
    figure: "01",
    heading: "1. Discovery & Goal Alignment",
    description: "Deep dive into your business, growth goals, target customers, and competitive market positioning in Quebec.",
    tag: "PHASE 01",
    imageSrc: "https://img.b2bpic.net/free-photo/businessman-designing-layout_53876-94872.jpg?_wi=1",
    imageAlt: "Discovery and business goal alignment",
  },
  {
    figure: "02",
    heading: "2. Strategy & UX Architecture",
    description: "Architect site structure, craft custom UI layouts, editorial typography, and conversion-oriented visual direction.",
    tag: "PHASE 02",
    imageSrc: "https://img.b2bpic.net/free-photo/web-page-design-user-interface-template-copy-space_53876-120721.jpg?_wi=1",
    imageAlt: "Strategy and custom website design",
  },
  {
    figure: "03",
    heading: "3. Development & SEO Tuning",
    description: "Engineering clean, mobile-first, ultra-fast web pages with search engine optimization (SEO) built directly into the codebase.",
    tag: "PHASE 03",
    imageSrc: "https://img.b2bpic.net/free-photo/extreme-close-up-shot-lines-code-displayed-computer-monitors_482257-94050.jpg?_wi=1",
    imageAlt: "Clean code development and performance testing",
  },
  {
    figure: "04",
    heading: "4. Launch & Continuous Support",
    description: "Seamless website deployment, domain configuration, Google analytics setup, and ongoing founder support.",
    tag: "PHASE 04",
    imageSrc: "https://img.b2bpic.net/free-photo/financial-application-ui-pc-screen-showing-company-revenue_482257-119232.jpg?_wi=1",
    imageAlt: "Launch and ongoing maintenance support",
  },
];

const ITEMS_FR: AlternatingStatRowsItem[] = [
  {
    figure: "01",
    heading: "1. Découverte & Analyse",
    description: "Compréhension approfondie de votre entreprise, vos objectifs de croissance et votre clientèle cible au Québec.",
    tag: "ÉTAPE 01",
    imageSrc: "https://img.b2bpic.net/free-photo/businessman-designing-layout_53876-94872.jpg?_wi=2",
    imageAlt: "Phase de découverte et objectifs",
  },
  {
    figure: "02",
    heading: "2. Stratégie & Design UX",
    description: "Conception de l'architecture du site, création d'interfaces sur mesure et optimisation de la conversion.",
    tag: "ÉTAPE 02",
    imageSrc: "https://img.b2bpic.net/free-photo/web-page-design-user-interface-template-copy-space_53876-120721.jpg?_wi=2",
    imageAlt: "Stratégie et design de site web",
  },
  {
    figure: "03",
    heading: "3. Développement & SEO",
    description: "Intégration technique mobile-first, rapidité de chargement exceptionnelle et référencement naturel optimisé.",
    tag: "ÉTAPE 03",
    imageSrc: "https://img.b2bpic.net/free-photo/extreme-close-up-shot-lines-code-displayed-computer-monitors_482257-94050.jpg?_wi=2",
    imageAlt: "Développement web et tests de performance",
  },
  {
    figure: "04",
    heading: "4. Lancement & Support",
    description: "Mise en ligne fluide, configuration Google Analytics, nom de domaine et accompagnement continu.",
    tag: "ÉTAPE 04",
    imageSrc: "https://img.b2bpic.net/free-photo/financial-application-ui-pc-screen-showing-company-revenue_482257-119232.jpg?_wi=2",
    imageAlt: "Lancement et support continu",
  },
];

const ProcessTiltTrack = ({
  note,
  title,
  description,
  items,
  ariaLabel,
  className,
}: ProcessTiltTrackProps) => {
  const { lang } = useLanguage();

  const labels = {
    en: {
      note: "CUSTOMER JOURNEY",
      title: "The 4-Stage JOAURA Process",
      description: "A simple, stress-free path from initial idea to high-converting website.",
    },
    fr: {
      note: "PARCOURS CLIENT",
      title: "Le Processus JOAURA en 4 Étapes",
      description: "Un parcours simple et structuré, de l'idée initiale jusqu'à la mise en ligne.",
    },
  };

  const l = labels[lang];
  const activeItems = items ?? (lang === "fr" ? ITEMS_FR : ITEMS_EN);

  return (
    <AlternatingStatRows
      headerNote={note ?? l.note}
      headerTitle={title ?? l.title}
      headerDescription={description ?? l.description}
      items={activeItems}
      ariaLabel={ariaLabel ?? l.title}
      className={className}
    />
  );
};

export default ProcessTiltTrack;
