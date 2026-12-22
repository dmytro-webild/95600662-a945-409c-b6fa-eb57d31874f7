import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Zap, Clock, ShieldCheck, Sparkles, CheckCircle2, ArrowRight, Store, UserCheck, Building2, Rocket } from "lucide-react";
import NudgeHeader from "@/components/kit/NudgeHeader";
import { useLanguage } from "@/context/language";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FastDeliveryTrackProps = {
  note?: string;
  title?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

type SectorCard = {
  id: string;
  badge: string;
  timeframe: string;
  icon: typeof Store;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  ctaText: string;
  href: string;
};

const SECTORS_EN: SectorCard[] = [
  {
    id: "local-services",
    badge: "EXPRESS 2-3 DAYS",
    timeframe: "2–3 Days",
    icon: Store,
    title: "Local Services & Trades",
    subtitle: "Dentists, Plumbers, Electricians, Salons, HVAC & Clinics",
    description: "Designed for service businesses that need instant credibility, local search visibility, and inbound leads.",
    bullets: [
      "High-converting landing page & service grid",
      "Tap-to-call & instant lead booking form",
      "Google Business Profile & local SEO setup",
      "Sub-second mobile speed optimization",
    ],
    ctaText: "Launch in 2-3 Days",
    href: "#pricing",
  },
  {
    id: "freelancers",
    badge: "RAPID 2-4 DAYS",
    timeframe: "2–4 Days",
    icon: UserCheck,
    title: "Freelancers & Consultants",
    subtitle: "Photographers, Designers, Coaches, Counselors & Advisors",
    description: "Personal branding websites that showcase your expertise, portfolio, and pricing to turn visitors into clients.",
    bullets: [
      "Editorial portfolio gallery & case studies",
      "Interactive service package breakdown",
      "Client testimonial wall & social proof",
      "Direct calendar booking integration",
    ],
    ctaText: "Launch in 2-4 Days",
    href: "#pricing",
  },
  {
    id: "small-business",
    badge: "FULL 3-5 DAYS",
    timeframe: "3–5 Days",
    icon: Building2,
    title: "Small Businesses & Retail",
    subtitle: "Restaurants, Retail Shops, Real Estate & Professional Firms",
    description: "Complete multi-page websites with high-end typography, structured menus, and lead generation funnels.",
    bullets: [
      "Up to 10 custom designed pages",
      "Product/Menu catalog & location maps",
      "Advanced lead capture & analytics setup",
      "Bilingual ready (English & French)",
    ],
    ctaText: "Launch in 3-5 Days",
    href: "#pricing",
  },
  {
    id: "startups",
    badge: "PRO 3-5 DAYS",
    timeframe: "3–5 Days",
    icon: Rocket,
    title: "Startups & E-Commerce",
    subtitle: "Online Brands, Digital Products, SaaS & Product Launches",
    description: "Fast-loading, agency-grade web applications and online stores engineered for maximum conversions.",
    bullets: [
      "Custom e-commerce or product showcase",
      "Seamless checkout & payment gateways",
      "Conversion rate optimization (CRO) UI",
      "1-on-1 Founder design & tech sprint",
    ],
    ctaText: "Launch in 3-5 Days",
    href: "#contact",
  },
];

const SECTORS_FR: SectorCard[] = [
  {
    id: "local-services",
    badge: "EXPRESS 2-3 JOURS",
    timeframe: "2–3 Jours",
    icon: Store,
    title: "Services Locaux & Artisans",
    subtitle: "Dentistes, Plombiers, Électriciens, Salons, Cliniques",
    description: "Conçu pour les entreprises de services recherchant crédibilité immédiate, visibilité locale et appels clients.",
    bullets: [
      "Page d'atterrissage & grille de services performante",
      "Bouton d'appel direct & formulaire de réservation",
      "Optimisation Google Business Profile & SEO local",
      "Vitesse de chargement mobile ultra-rapide",
    ],
    ctaText: "Lancer en 2-3 Jours",
    href: "#pricing",
  },
  {
    id: "freelancers",
    badge: "RAPIDE 2-4 JOURS",
    timeframe: "2–4 Jours",
    icon: UserCheck,
    title: "Pigistes & Consultants",
    subtitle: "Photographes, Designers, Coachs, Conseillers",
    description: "Sites de marque personnelle mettant en valeur votre portfolio et vos forfaits pour convertir vos visiteurs.",
    bullets: [
      "Galerie de portfolio éditoriale & étude de cas",
      "Présentation interactive de vos services",
      "Mur de témoignages clients & preuves sociales",
      "Intégration directe de calendrier de RDV",
    ],
    ctaText: "Lancer en 2-4 Jours",
    href: "#pricing",
  },
  {
    id: "small-business",
    badge: "COMPLET 3-5 JOURS",
    timeframe: "3–5 Jours",
    icon: Building2,
    title: "PME & Commerces de Proximité",
    subtitle: "Restaurants, Boutiques, Courtiers & Cabinets",
    description: "Sites multi-pages complets avec typographie haut de gamme, catalogues et tunnels de conversion.",
    bullets: [
      "Jusqu'à 10 pages conçues sur mesure",
      "Catalogue produits/menus & cartes Google Maps",
      "Capture de leads avancée & configuration analytique",
      "Architecture bilingue (Français & Anglais)",
    ],
    ctaText: "Lancer en 3-5 Jours",
    href: "#pricing",
  },
  {
    id: "startups",
    badge: "PRO 3-5 JOURS",
    timeframe: "3–5 Jours",
    icon: Rocket,
    title: "Startups & E-Commerce",
    subtitle: "Marques en Ligne, Produits Numériques & Lancement",
    description: "Boutiques et applications web de niveau agence conçues pour un impact visuel et un taux de conversion maximal.",
    bullets: [
      "Boutique e-commerce ou vitrine de produit sur mesure",
      "Passerelles de paiement & paiement sécurisé",
      "Interface optimisée pour le taux de conversion",
      "Sprint design & dev en direct avec le fondateur",
    ],
    ctaText: "Lancer en 3-5 Jours",
    href: "#contact",
  },
];

const SPRINT_STEPS_EN = [
  {
    step: "01",
    label: "STEP 1",
    title: "Choose Your Website",
    description: "Select a package (One Page $499, Starter $899, Business $1,499, or Custom $1,999 CAD) and share your requirements, content, and branding assets.",
  },
  {
    step: "02",
    label: "STEP 2",
    title: "Design & Build",
    description: "We create the custom website with premium agency typography, layout, micro-interactions, and fast mobile code, collecting your feedback.",
  },
  {
    step: "03",
    label: "STEP 3",
    title: "Launch",
    description: "Final approval, domain linking, performance tuning under 1 sec, official publication, and full handover.",
  },
];

const SPRINT_STEPS_FR = [
  {
    step: "01",
    label: "ÉTAPE 1",
    title: "Choisissez Votre Site Web",
    description: "Sélectionnez un forfait (One Page $499, Starter $899, Business $1,499 ou Custom $1,999 CAD) et partagez vos besoins, contenu et visuels.",
  },
  {
    step: "02",
    label: "ÉTAPE 2",
    title: "Design & Création",
    description: "Nous créons le site web sur mesure avec une finition haut de gamme et recueillons vos retours.",
  },
  {
    step: "03",
    label: "ÉTAPE 3",
    title: "Lancement",
    description: "Approbation finale, liaison du nom de domaine, optimisation de vitesse sous 1s, publication officielle et remise des accès.",
  },
];

const FastDeliveryTrack = ({
  note,
  title,
  description,
  ariaLabel,
  className,
}: FastDeliveryTrackProps) => {
  const reduce = !!useReducedMotion();
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<string>("local-services");

  const defaultNote = note ?? (lang === "fr" ? "LIVRAISON EXPRESS 2-5 JOURS" : "FAST 2-5 DAY TURNAROUND");
  const defaultTitle = title ?? (lang === "fr" ? "Conçu Pour PME, Artisans & Startups" : "Fast 2-5 Day Delivery. Premium Look.");
  const defaultDesc =
    description ??
    (lang === "fr"
      ? "Pas d'attente de 3 mois. Obtenez un site web sur mesure haut de gamme conçu pour PME, pigistes et startups à une vitesse record."
      : "No 3-month agency delays. Get a custom, high-converting website designed & delivered in 2 to 5 business days.");

  const sectors = lang === "fr" ? SECTORS_FR : SECTORS_EN;
  const sprintSteps = lang === "fr" ? SPRINT_STEPS_FR : SPRINT_STEPS_EN;

  const selectedSector = sectors.find((s) => s.id === activeTab) || sectors[0];

  return (
    <section
      aria-label={ariaLabel ?? defaultTitle}
      className={cn("relative py-[var(--section-space)] bg-background text-foreground isolate overflow-hidden", className)}
    >
      <div className="mx-auto w-[var(--container)] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <NudgeHeader note={defaultNote} title={defaultTitle} description={defaultDesc} />

        {/* Delivery Timeframe Guarantee Banner */}
        <div className="mt-4 text-center">
          <p className="font-[family-name:var(--font-label)] text-xs text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {lang === "fr"
              ? "⚡ Délai standard de livraison : 2 à 5 jours ouvrables pour les projets éligibles, débutant une fois l'ensemble du contenu, des éléments visuels, des informations et du paiement reçus. Les projets complexes peuvent nécessiter un délai supplémentaire."
              : "⚡ Standard delivery timeframe: 2–5 business days for eligible website projects, beginning once all required content, assets, information, and payment have been received. Complex projects may require additional time."}
          </p>
        </div>

        {/* Top Guarantee Value Highlights */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <div className="flex items-center gap-3 p-4 rounded-[var(--radius-card)] bg-card border border-border shadow-sm">
            <div className="flex size-10 items-center justify-center rounded-full bg-accent/15 text-accent shrink-0">
              <Clock className="size-5" />
            </div>
            <div>
              <p className="font-[family-name:var(--font-label)] text-[10px] sm:text-xs uppercase text-muted-foreground">{lang === "fr" ? "DÉLAI" : "SPEED"}</p>
              <p className="font-[family-name:var(--font-heading)] font-bold text-sm text-foreground">2–5 Business Days</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-[var(--radius-card)] bg-card border border-border shadow-sm">
            <div className="flex size-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground shrink-0">
              <Sparkles className="size-5" />
            </div>
            <div>
              <p className="font-[family-name:var(--font-label)] text-[10px] sm:text-xs uppercase text-muted-foreground">{lang === "fr" ? "ESTHÉTIQUE" : "LOOK & FEEL"}</p>
              <p className="font-[family-name:var(--font-heading)] font-bold text-sm text-foreground">Premium Agency Polish</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-[var(--radius-card)] bg-card border border-border shadow-sm">
            <div className="flex size-10 items-center justify-center rounded-full bg-accent/15 text-accent shrink-0">
              <Zap className="size-5" />
            </div>
            <div>
              <p className="font-[family-name:var(--font-label)] text-[10px] sm:text-xs uppercase text-muted-foreground">{lang === "fr" ? "CIBLE" : "TARGETED FOR"}</p>
              <p className="font-[family-name:var(--font-heading)] font-bold text-sm text-foreground">Small Biz & Startups</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-[var(--radius-card)] bg-card border border-border shadow-sm">
            <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary shrink-0">
              <ShieldCheck className="size-5" />
            </div>
            <div>
              <p className="font-[family-name:var(--font-label)] text-[10px] sm:text-xs uppercase text-muted-foreground">{lang === "fr" ? "CONTACT" : "EXECUTION"}</p>
              <p className="font-[family-name:var(--font-heading)] font-bold text-sm text-foreground">1-on-1 Founder Direct</p>
            </div>
          </div>
        </div>

        {/* Delivery Sector Tabs & Showcase */}
        <div className="mt-14">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/50 text-secondary-foreground font-[family-name:var(--font-label)] text-xs font-bold uppercase tracking-wider mb-3">
              <Clock className="size-3.5 text-accent" />
              {lang === "fr" ? "CHOISISSEZ VOTRE SECTEUR D'ACTIVITÉ" : "SELECT YOUR BUSINESS SECTOR"}
            </span>
            <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] font-bold uppercase tracking-tight">
              {lang === "fr" ? "Combien de temps prendra votre site ?" : "How fast will your website launch?"}
            </h3>
          </div>

          {/* Selector Tabs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 bg-card/70 p-2.5 rounded-[var(--radius-card)] border border-border">
            {sectors.map((sector) => {
              const IconComp = sector.icon;
              const isActive = activeTab === sector.id;
              return (
                <button
                  key={sector.id}
                  onClick={() => setActiveTab(sector.id)}
                  className={cn(
                    "flex flex-col items-start gap-2 p-3.5 sm:p-4 rounded-[var(--radius)] text-left transition-all duration-200 cursor-pointer border",
                    isActive
                      ? "bg-primary text-primary-foreground border-primary shadow-md"
                      : "bg-card hover:bg-muted/50 text-foreground border-border hover:border-primary/30"
                  )}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className={cn(
                      "inline-block font-[family-name:var(--font-label)] text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wider",
                      isActive ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
                    )}>
                      {sector.badge}
                    </span>
                    <IconComp className={cn("size-4 sm:size-5", isActive ? "text-secondary" : "text-muted-foreground")} />
                  </div>
                  <div>
                    <h4 className="font-[family-name:var(--font-heading)] font-bold text-sm sm:text-base leading-snug">
                      {sector.title}
                    </h4>
                    <p className={cn("font-[family-name:var(--font-label)] text-xs mt-0.5", isActive ? "text-primary-foreground/80" : "text-muted-foreground")}>
                      {sector.timeframe}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Sector Card Details */}
          <div className="mt-6 rounded-[var(--radius-card)] bg-card border border-border p-6 sm:p-8 md:p-10 shadow-lg relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 flex flex-col items-start gap-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-accent text-accent-foreground font-[family-name:var(--font-label)] text-xs font-bold uppercase tracking-wider">
                    {selectedSector.badge}
                  </span>
                  <span className="font-[family-name:var(--font-label)] text-xs font-medium text-muted-foreground">
                    {lang === "fr" ? "Garanti en jours ouvrables" : "Guaranteed business day delivery"}
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold uppercase tracking-tight text-foreground">
                  {selectedSector.title}
                </h3>
                <p className="font-[family-name:var(--font-label)] text-xs sm:text-sm text-accent font-semibold">
                  {selectedSector.subtitle}
                </p>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {selectedSector.description}
                </p>

                <div className="w-full pt-2">
                  <p className="font-[family-name:var(--font-label)] text-xs uppercase font-bold text-foreground mb-3 tracking-wider">
                    {lang === "fr" ? "INCLUS DANS LA LIVRAISON RAPIDE :" : "INCLUDED IN YOUR FAST TURNAROUND:"}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedSector.bullets.map((bullet, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="size-4 text-accent shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm font-medium text-foreground">{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <a
                    href={selectedSector.href}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[var(--radius-button)] bg-primary text-primary-foreground font-[family-name:var(--font-label)] text-xs uppercase tracking-wider font-bold hover:bg-primary/90 transition-colors shadow-md"
                  >
                    <span>{selectedSector.ctaText}</span>
                    <ArrowRight className="size-4" />
                  </a>
                  <span className="text-xs font-[family-name:var(--font-label)] text-muted-foreground">
                    {lang === "fr" ? "Acompte de 50% au démarrage" : "50% deposit to initiate"}
                  </span>
                </div>
              </div>

              {/* Right Side Aesthetic Visual Box */}
              <div className="lg:col-span-5 bg-background rounded-[var(--radius-card)] p-6 border border-border shadow-sm flex flex-col justify-between gap-6">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-2">
                    <span className="size-3 rounded-full bg-accent animate-pulse" />
                    <span className="font-[family-name:var(--font-label)] text-xs uppercase font-bold text-foreground">
                      {lang === "fr" ? "ACCÉLÉRATEUR DE LIVRAISON" : "EXPRESS DELIVERABLE METRICS"}
                    </span>
                  </div>
                  <span className="font-[family-name:var(--font-label)] text-xs text-muted-foreground">JOAURA CAD</span>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground font-[family-name:var(--font-label)]">{lang === "fr" ? "Design & Qualité Visuelle" : "Design & Aesthetic Polish"}</span>
                    <span className="font-bold font-[family-name:var(--font-label)] text-accent">{lang === "fr" ? "Haut de Gamme" : "Agency Quality Tier"}</span>
                  </div>
                  <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
                    <div className="bg-accent h-full w-[100%]" />
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground font-[family-name:var(--font-label)]">{lang === "fr" ? "Délai de Conduite de Projet" : "Project Execution Speed"}</span>
                    <span className="font-bold font-[family-name:var(--font-label)] text-foreground">{selectedSector.timeframe}</span>
                  </div>
                  <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
                    <div className="bg-foreground h-full w-[95%]" />
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground font-[family-name:var(--font-label)]">{lang === "fr" ? "Vitesse de Chargement Mobile" : "Mobile Speed Performance"}</span>
                    <span className="font-bold font-[family-name:var(--font-label)] text-accent">Sub-1s (&gt;98 Score)</span>
                  </div>
                  <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
                    <div className="bg-accent h-full w-[98%]" />
                  </div>
                </div>

                <div className="p-4 rounded-[var(--radius)] bg-secondary/30 border border-secondary/50 text-center">
                  <p className="font-[family-name:var(--font-label)] text-xs text-foreground font-medium">
                    {lang === "fr" 
                      ? "⚡ Conçu spécialement pour les petites entreprises et indépendants sans bureaucratie."
                      : "⚡ Crafted for ambitious small businesses without corporate agency delays."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Step Rapid Sprint Timeline */}
        <div className="mt-16">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="font-[family-name:var(--font-label)] text-xs uppercase tracking-wider text-muted-foreground font-bold">
              {lang === "fr" ? "COMMENT NOUS TRAVAILLONS" : "THE EXPRESS SPRINT"}
            </span>
            <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] font-bold uppercase tracking-tight mt-1">
              {lang === "fr" ? "Le Sprint de 2 à 5 Jours" : "The 2–5 Day Delivery Sprint"}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {sprintSteps.map((s, idx) => (
              <motion.div
                key={s.step}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative rounded-[var(--radius-card)] bg-card border border-border p-6 font-sans flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-[family-name:var(--font-heading)] text-2xl font-bold text-accent">{s.step}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-secondary/50 font-[family-name:var(--font-label)] text-xs font-bold uppercase text-foreground">
                      {s.label}
                    </span>
                  </div>
                  <h4 className="font-[family-name:var(--font-heading)] font-bold text-base text-foreground mb-2">
                    {s.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {s.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Agency Comparison Banner */}
        <div className="mt-16 rounded-[var(--radius-card)] bg-deep text-deep-foreground p-8 sm:p-10 border border-border relative overflow-hidden shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <span className="inline-block font-[family-name:var(--font-label)] text-xs uppercase font-bold tracking-wider px-3 py-1 rounded-full bg-accent text-accent-foreground">
                {lang === "fr" ? "AVANTAGE DE PRIX & D'EXÉCUTION" : "VALUE & EXECUTION COMPARISON"}
              </span>
              <h3 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                {lang === "fr" ? "Pourquoi attendre 3 mois pour un lancement ?" : "Why wait 3 months for an agency launch?"}
              </h3>
              <p className="text-sm sm:text-base text-deep-foreground/80 max-w-2xl leading-relaxed">
                {lang === "fr"
                  ? "Les agences traditionnelles imposent des réunions sans fin et des délais de plusieurs mois. JOAURA livre un esthétisme de luxe sur mesure en 2 à 5 jours."
                  : "Traditional web agencies involve endless committee meetings and multi-month timelines. JOAURA delivers custom luxury websites in 2 to 5 business days."}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground rounded-[var(--radius-button)] font-[family-name:var(--font-label)] text-xs sm:text-sm uppercase tracking-wider font-bold hover:bg-secondary/90 transition-all shadow-md hover:scale-[1.01]"
              >
                <span>{lang === "fr" ? "Démarrer Votre Projet Express" : "Get Your Express Site"}</span>
                <ArrowRight className="size-4" />
              </a>
              <p className="font-[family-name:var(--font-label)] text-[11px] text-deep-foreground/60 mt-2">
                {lang === "fr" ? "Disponibilité limitée Q3 — Réservation immédiate" : "Limited Q3 slots — Direct founder delivery"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FastDeliveryTrack;
