import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import NudgeHeader from "@/components/kit/NudgeHeader";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import { useLanguage } from "@/context/language";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type TeamPolaroidWallProps = {
  note?: string;
  title?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

const TeamPolaroidWall = ({
  ariaLabel,
  className,
}: TeamPolaroidWallProps) => {
  const reduce = !!useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();

  const content = {
    en: {
      note: "THE FOUNDER",
      title: "Meet the Founder & Strategy",
      description: "When you work with JOAURA, you work directly with me. No account managers, no diluted communication—just dedicated craftsman-level web development and digital growth.",
      founderName: "Jordan Morales",
      founderRole: "Founder & Lead Developer",
      bio: "I craft custom websites designed to help ambitious businesses establish authority, attract qualified client inquiries, and achieve predictable growth in Quebec and beyond.",
      pillarsTitle: "Why Montreal Businesses Trust JOAURA",
      pillars: [
        {
          title: "Direct Founder Commitment",
          description: "Every line of code and design decision is personally handled by the founder to guarantee high-touch service and accountability.",
        },
        {
          title: "Performance & SEO Built-In",
          description: "Lightning-fast page loading speeds, clean semantic structure, and local search optimization from day one.",
        },
        {
          title: "Total Price & Scope Transparency",
          description: "Clear fixed CAD pricing with explicit deliverables, zero hidden fees, and complete ownership of your site upon launch.",
        },
        {
          title: "Ongoing Dedicated Partnership",
          description: "We don't vanish after launch. Continuous maintenance, security monitoring, and growth strategy options keep your site thriving.",
        },
      ],
    },
    fr: {
      note: "LE FONDATEUR",
      title: "Rencontrez le Fondateur",
      description: "En travaillant avec JOAURA, vous collaborez directement avec moi. Aucun intermédiaire, une communication directe et une qualité de conception web sans compromis.",
      founderName: "Jordan Morales",
      founderRole: "Fondateur & Développeur Principal",
      bio: "Je conçois des sites web sur mesure pour aider les entreprises ambitieuses à établir leur autorité, générer des prospects qualifiés et accélérer leur croissance au Québec.",
      pillarsTitle: "Pourquoi les entreprises font confiance à JOAURA",
      pillars: [
        {
          title: "Engagement Direct du Fondateur",
          description: "Chaque ligne de code et chaque détail visuel sont pris en charge directement par le fondateur pour une qualité irréprochable.",
        },
        {
          title: "Performance & SEO Intégrés",
          description: "Vitesse de chargement optimale, architecture propre et référencement naturel local (SEO) configuré dès le premier jour.",
        },
        {
          title: "Transparence Totale sur les Prix",
          description: "Des forfaits en CAD fixes et clairs, sans aucun frais caché et avec une pleine propriété de votre site web dès sa livraison.",
        },
        {
          title: "Partenariat & Suivi Continu",
          description: "Un accompagnement durable avec de la maintenance, du suivi de sécurité et de l'optimisation continue après le lancement.",
        },
      ],
    },
  };

  const t = content[lang];

  return (
    <section
      aria-label={ariaLabel ?? t.title}
      className={cn("relative z-10 overflow-x-clip bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        <NudgeHeader note={t.note} title={t.title} description={t.description} />

        <div ref={listRef} className="mt-[clamp(2.5rem,5vw,4.5rem)] grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Founder Polaroid Card */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative w-full max-w-sm rounded-[var(--radius-card)] border border-border bg-card p-4 pb-6 shadow-xl ring-1 ring-border">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg">
                <ImageScrollParallax
                  imageSrc="https://img.b2bpic.net/free-photo/portrait-smiling-businessman-sitting-desk-table-business-company-office_482257-16773.jpg?_wi=1"
                  imageAlt={t.founderName}
                  strength={0.1}
                  className="absolute inset-0 aspect-auto h-full rounded-none"
                />
              </div>
              <div className="mt-4 flex flex-col gap-1 text-center">
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-medium leading-tight">
                  {t.founderName}
                </h3>
                <p className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
                  {t.founderRole}
                </p>
                <p className="mt-2 text-[length:var(--text-small)] text-foreground/80 leading-relaxed px-2">
                  "{t.bio}"
                </p>
              </div>
              <div className="mt-4 flex justify-center">
                <span className="inline-flex items-center rounded-full border border-border bg-secondary px-3 py-1 font-mono text-[0.7rem] uppercase text-foreground">
                  📍 Montreal, Quebec • 1-on-1 Dedicated Support
                </span>
              </div>
            </div>
          </motion.div>

          {/* Pillars of Trust */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-medium tracking-tight">
              {t.pillarsTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.pillars.map((pillar, i) => (
                <motion.div
                  key={i}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex flex-col gap-2 rounded-[var(--radius-card)] border border-border bg-card p-5 text-card-foreground shadow-sm"
                >
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary font-mono text-xs font-bold text-secondary-foreground">
                      0{i + 1}
                    </div>
                    <h4 className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] font-medium leading-snug">
                      {pillar.title}
                    </h4>
                  </div>
                  <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamPolaroidWall;
