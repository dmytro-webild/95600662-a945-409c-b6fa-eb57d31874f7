import NudgeHeader from "@/components/kit/NudgeHeader";
import PerspectiveTiles from "@/components/showcase/PerspectiveTiles";
import { useLanguage } from "@/context/language";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Project = {
  title: string;
  category: string;
  type: "Client Project" | "Design Concept";
  description: string;
  date?: string;
  tags?: string[];
  imageSrc: string;
  imageAlt?: string;
  href?: string;
};

type GalleryFolderStackProps = {
  note?: string;
  title?: string;
  description?: string;
  items?: Project[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_PROJECTS: Project[] = [
  {
    title: "Apex Construction Co.",
    category: "Construction & Contracting",
    type: "Client Project",
    date: "Montreal, QC • 2026",
    description: "High-converting modern digital platform engineered for commercial general contractors and builders across Quebec.",
    tags: ["Construction", "Lead Generation", "Mobile-First", "Client Project"],
    imageSrc: "https://img.b2bpic.net/free-photo/beautiful-prism-light-concept_23-2148599266.jpg",
    imageAlt: "Apex Construction website concept mockup",
    href: "#contact",
  },
  {
    title: "Lumière Dental & Aesthetics",
    category: "Dental & Medical Clinics",
    type: "Client Project",
    date: "Laval, QC • 2026",
    description: "Patient-focused web experience with online appointment scheduling, service guides, and trust-building patient reviews.",
    tags: ["Dental Clinics", "Online Booking", "Local SEO", "Client Project"],
    imageSrc: "https://img.b2bpic.net/free-photo/beautiful-prism-light-deflection_23-2148599264.jpg",
    imageAlt: "Lumiere Dental clinic web interface mockup",
    href: "#contact",
  },
  {
    title: "Élégance Beauty & Spa",
    category: "Beauty & Wellness",
    type: "Design Concept",
    date: "Montreal, QC • Concept",
    description: "Editorial digital experience tailored for luxury wellness, esthetics clinics, and boutique beauty salons.",
    tags: ["Beauty & Spa", "Editorial Design", "Concept Work"],
    imageSrc: "https://img.b2bpic.net/free-photo/beautiful-prism-light-concept_23-2148599230.jpg",
    imageAlt: "Elegance Spa website design mockup",
    href: "#contact",
  },
  {
    title: "Vanguard Realty",
    category: "Real Estate & Architecture",
    type: "Client Project",
    date: "Brossard, QC • 2026",
    description: "Sleek real estate platform engineered to capture high-value property buyers, featuring interactive property showcases.",
    tags: ["Real Estate", "Property Portal", "SEO Strategy", "Client Project"],
    imageSrc: "https://img.b2bpic.net/free-photo/prism-dispersing-light-concept_23-2148599209.jpg",
    imageAlt: "Vanguard Realty web platform mockup",
    href: "#contact",
  },
  {
    title: "Bistro Moderne Montreal",
    category: "Restaurants & Hospitality",
    type: "Design Concept",
    date: "Montreal, QC • Concept",
    description: "Interactive restaurant web application with digital menus, table reservation integration, and mobile ordering flow.",
    tags: ["Restaurants", "UI Design", "Menu & Booking", "Concept Work"],
    imageSrc: "https://img.b2bpic.net/free-photo/professional-employee-analyzing-business-data-pc-copy-space-screen_482257-122713.jpg?_wi=2",
    imageAlt: "Bistro Moderne website mockup",
    href: "#contact",
  },
  {
    title: "Monet Advisory Group",
    category: "Professional Services",
    type: "Client Project",
    date: "Montreal, QC • 2026",
    description: "Authoritative financial advisory web portal designed to establish instant trust and capture corporate consultation inquiries.",
    tags: ["Professional Services", "Corporate Site", "Conversion Design", "Client Project"],
    imageSrc: "https://img.b2bpic.net/free-photo/person-holding-white-smartphone-screen-mockup_9975-133800.jpg?_wi=2",
    imageAlt: "Monet Advisory financial website mockup",
    href: "#contact",
  },
];

const GalleryFolderStack = ({
  note,
  title,
  description,
  items,
  ariaLabel,
  className,
}: GalleryFolderStackProps) => {
  const { lang } = useLanguage();

  const labels = {
    en: {
      note: "PORTFOLIO EXPERIENCE",
      title: "Featured Works & Concepts",
      description: "Explore custom websites and high-converting design systems engineered for Montreal and Quebec businesses across key industries.",
    },
    fr: {
      note: "PORTFOLIO & EXPÉRIENCE",
      title: "Projets & Concepts Réalisés",
      description: "Découvrez nos créations sur mesure et interfaces hautement performantes conçues pour les entreprises du Québec.",
    },
  };

  const l = labels[lang];
  const activeProjects = items ?? DEFAULT_PROJECTS;

  const tileItems = activeProjects.map((item) => ({
    title: item.title,
    category: `${item.type === "Client Project" ? "✓ Client Project" : "✦ Concept"} • ${item.category}`,
    description: item.description,
    imageSrc: item.imageSrc,
    imageAlt: item.imageAlt ?? item.title,
    href: item.href,
  }));

  return (
    <section data-scene aria-label={ariaLabel ?? title ?? l.title} className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)] px-4 sm:px-6 lg:px-8">
        <NudgeHeader note={note ?? l.note} title={title ?? l.title} description={description ?? l.description} className="mb-8" />
        <PerspectiveTiles items={tileItems} ariaLabel={ariaLabel ?? l.title} />
      </div>
    </section>
  );
};

export default GalleryFolderStack;
