import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useImageReady, useKitMotion } from "@/components/kit/kitMotion";
import NudgeHeader from "@/components/kit/NudgeHeader";
import NudgeFrame from "@/components/kit/NudgeFrame";
import Media, { MotionMedia } from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";
import { useLanguage } from "@/context/language";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Photo = { imageSrc: string; imageAlt?: string };

type ContactFramedWindowProps = {
  ariaLabel?: string;
  className?: string;
};

const defaults: Photo[] = [
  { imageSrc: "https://img.b2bpic.net/free-photo/professional-employee-analyzing-business-data-pc-copy-space-screen_482257-122713.jpg?_wi=1", imageAlt: "Montreal workspace and computer setup" },
  { imageSrc: "https://img.b2bpic.net/free-photo/person-holding-white-smartphone-screen-mockup_9975-133800.jpg?_wi=1", imageAlt: "Mobile website design preview mockup" },
];

const ContactFramedWindow = ({
  ariaLabel,
  className,
}: ContactFramedWindowProps) => {
  const reduce = !!useReducedMotion();
  const kit = useKitMotion();
  const windowRef = useRef<HTMLDivElement>(null);
  const ready = useRef<number[]>([0]);
  const inView = useInView(windowRef, { once: true, amount: 0.2 });
  const form = useSiteForm();
  const [slide, setSlide] = useState({ current: 0, previous: -1, round: 0 });
  const { scrollYProgress } = useScroll({ target: windowRef, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const { lang } = useLanguage();

  const images = defaults;
  const count = images.length;

  useEffect(() => {
    if (!inView || count < 2) return;
    const loaders = images.slice(1).map((photo, offset) => {
      const image = new Image();
      image.onload = () => {
        if (!ready.current.includes(offset + 1)) ready.current = [...ready.current, offset + 1].sort((a, b) => a - b);
      };
      image.src = photo.imageSrc;
      return image;
    });
    return () => loaders.forEach((image) => (image.onload = null));
  }, [inView, images, count]);

  useEffect(() => {
    if (!inView || reduce || count < 2) return;
    const id = window.setInterval(() => {
      setSlide((s) => {
        const list = ready.current;
        if (list.length < 2) return s;
        const next = list.find((index) => index > s.current) ?? list[0];
        return next === s.current ? s : { current: next, previous: s.current, round: s.round + 1 };
      });
    }, 4000);
    return () => window.clearInterval(id);
  }, [inView, reduce, count]);

  const labels = {
    en: {
      note: "START YOUR PROJECT",
      title: "Let's Build Your Website",
      description: "Fill out the inquiry form below or email us directly at . We respond within 24 hours.",
      nameLabel: "Full Name",
      businessLabel: "Business Name",
      emailLabel: "Work Email",
      phoneLabel: "Phone Number",
      serviceLabel: "Service Required",
      budgetLabel: "Estimated Budget (CAD)",
      messageLabel: "Project Description & Goals",
      submitText: "Send Inquiry",
      sendingText: "Sending inquiry...",
      successText: "Thank you! Your inquiry has been sent. We will respond within 24 hours.",
      errorText: "Submission failed. Please try again or email ",
      caption: "Montreal studio • Now booking Q3",
      chip: "MONTREAL.QC",
      directEmailTitle: "Direct Email Inquiry",
      directEmail: "",
    },
    fr: {
      note: "COMMENCER VOTRE PROJET",
      title: "Concevons Votre Site Web",
      description: "Remplissez le formulaire ci-dessous ou écrivez-nous directement à . Réponse sous 24h.",
      nameLabel: "Nom Complet",
      businessLabel: "Nom de l'Entreprise",
      emailLabel: "Courriel Professionnel",
      phoneLabel: "Numéro de Téléphone",
      serviceLabel: "Service Requis",
      budgetLabel: "Budget Estimé (CAD)",
      messageLabel: "Description du Projet & Objectifs",
      submitText: "Envoyer la Demande",
      sendingText: "Envoi en cours...",
      successText: "Merci! Votre demande a été envoyée. Nous vous répondrons d'ici 24 heures.",
      errorText: "Échec de l'envoi. Veuillez réespérer ou nous contacter à ",
      caption: "Studio Montréal • Inscriptions Q3",
      chip: "MONTRÉAL.QC",
      directEmailTitle: "Courriel Direct",
      directEmail: "",
    },
  };

  const l = labels[lang];

  const current = images[slide.current] ?? images[0];
  const previous = slide.previous >= 0 ? images[slide.previous] : undefined;
  const imgReady = useImageReady(windowRef, inView);
  const play = (inView && imgReady) || reduce;
  const hidden = slide.round === 0 ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 0% 100%)";

  return (
    <section aria-label={ariaLabel ?? l.title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-[clamp(3rem,5vw,5rem)] lg:grid-cols-2 lg:items-stretch">
        <div className="flex flex-col">
          <NudgeHeader note={l.note} title={l.title} description={l.description} align="left" />

          {/* Business Email Banner */}
          <div className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-border bg-secondary/50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 text-accent font-mono text-sm">
                ✉
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{l.directEmailTitle}</p>
                <a href={`mailto:${l.directEmail}`} className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] font-bold text-foreground hover:underline">
                  {l.directEmail}
                </a>
              </div>
            </div>
            <a href={`mailto:${l.directEmail}`} className="btn-secondary h-9 px-4 text-xs">
              Copy / Mail
            </a>
          </div>

          <motion.form
            onSubmit={form.onSubmit}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.15 }}
            className="mt-8 grid grid-cols-1 gap-x-[1rem] gap-y-[1.25rem] sm:grid-cols-2"
          >
            {form.honeypot}
            
            {/* Full Name */}
            <label className="flex min-w-0 flex-col gap-[0.5rem]">
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">{l.nameLabel} *</p>
              <input
                name="name"
                type="text"
                required
                placeholder="John Doe"
                className="w-full min-w-0 rounded-none bg-card px-[1rem] py-[0.875rem] text-[length:var(--text-body)] text-card-foreground outline-none ring-foreground transition-shadow focus:ring-[1.5px]"
              />
            </label>

            {/* Business Name */}
            <label className="flex min-w-0 flex-col gap-[0.5rem]">
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">{l.businessLabel}</p>
              <input
                name="extra"
                type="text"
                placeholder="Acme Co."
                className="w-full min-w-0 rounded-none bg-card px-[1rem] py-[0.875rem] text-[length:var(--text-body)] text-card-foreground outline-none ring-foreground transition-shadow focus:ring-[1.5px]"
              />
            </label>

            {/* Email */}
            <label className="flex min-w-0 flex-col gap-[0.5rem]">
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">{l.emailLabel} *</p>
              <input
                name="email"
                type="email"
                required
                placeholder=""
                className="w-full min-w-0 rounded-none bg-card px-[1rem] py-[0.875rem] text-[length:var(--text-body)] text-card-foreground outline-none ring-foreground transition-shadow focus:ring-[1.5px]"
              />
            </label>

            {/* Phone */}
            <label className="flex min-w-0 flex-col gap-[0.5rem]">
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">{l.phoneLabel}</p>
              <input
                name="phone"
                type="tel"
                placeholder=""
                className="w-full min-w-0 rounded-none bg-card px-[1rem] py-[0.875rem] text-[length:var(--text-body)] text-card-foreground outline-none ring-foreground transition-shadow focus:ring-[1.5px]"
              />
            </label>

            {/* Service Required */}
            <label className="flex min-w-0 flex-col gap-[0.5rem] sm:col-span-2">
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">{l.serviceLabel} *</p>
              <select
                name="service"
                required
                className="w-full min-w-0 rounded-none bg-card px-[1rem] py-[0.875rem] text-[length:var(--text-body)] text-card-foreground outline-none ring-foreground transition-shadow focus:ring-[1.5px]"
              >
                <option value="Web Design & Development">{lang === "fr" ? "1. Conception Web & Développement" : "1. Web Design & Development"}</option>
                <option value="E-Commerce & Online Stores">{lang === "fr" ? "2. E-Commerce & Boutiques en Ligne" : "2. E-Commerce & Online Stores"}</option>
                <option value="Digital Growth & Local SEO">{lang === "fr" ? "3. Croissance Digitale & SEO Local" : "3. Digital Growth & Local SEO"}</option>
                <option value="Full Package All-in-One">{lang === "fr" ? "4. Forfait Complet Tout-en-Un" : "4. Full Package All-in-One Solution"}</option>
              </select>
            </label>

            {/* Estimated Budget */}
            <label className="flex min-w-0 flex-col gap-[0.5rem] sm:col-span-2">
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">{l.budgetLabel}</p>
              <select
                name="budget"
                className="w-full min-w-0 rounded-none bg-card px-[1rem] py-[0.875rem] text-[length:var(--text-body)] text-card-foreground outline-none ring-foreground transition-shadow focus:ring-[1.5px]"
              >
                <option value="Starter Web ($1,499 CAD)">Starter Web ($1,499 CAD)</option>
                <option value="Business Web ($2,499 CAD)">Business Web ($2,499 CAD - Recommended)</option>
                <option value="Premium Web ($3,999+ CAD)">Premium Web ($3,999+ CAD)</option>
                <option value="Growth Plan ($499-$899/mo CAD)">Digital Growth Plan ($499 - $899 CAD / month)</option>
                <option value="Custom Scope">{lang === "fr" ? "Devis sur mesure" : "Custom Scope Proposal"}</option>
              </select>
            </label>

            {/* Message / Project Details */}
            <label className="flex min-w-0 flex-col gap-[0.5rem] sm:col-span-2">
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">{l.messageLabel} *</p>
              <textarea
                name="message"
                rows={4}
                required
                placeholder="Tell us about your business, current website, timeline, and goals..."
                className="w-full resize-none rounded-none bg-card px-[1rem] py-[0.875rem] text-[length:var(--text-body)] text-card-foreground outline-none ring-foreground transition-shadow focus:ring-[1.5px]"
              />
            </label>

            <div className="flex flex-wrap items-center gap-[1rem] pt-[0.5rem] sm:col-span-2">
              <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="btn-primary group gap-[0.75rem] pl-[0.4rem]">
                <div aria-hidden="true" className="grid size-[2.05rem] place-items-center bg-secondary text-secondary-foreground transition-colors duration-[var(--dur-fast)] group-hover:bg-background group-focus-visible:bg-background">
                  <svg viewBox="0 0 16 16" className="size-[0.9rem]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square">
                    <path d="M3 4l4 4-4 4M8.5 4l4 4-4 4" />
                  </svg>
                </div>
                <p className="btn-label">{form.sending ? l.sendingText : form.failed ? l.errorText : l.submitText}</p>
              </button>
              {form.sent && <p role="status" className="text-[length:var(--text-small)] text-emerald-600 font-medium">{l.successText}</p>}
            </div>
          </motion.form>
        </div>

        <div className="flex flex-col items-end gap-[1.25rem]">
          <NudgeFrame tone="foreground" delay={0.1} className="h-[24rem] w-full lg:h-auto lg:min-h-[30rem] lg:flex-1">
            <div ref={windowRef} role="img" aria-label={current.imageAlt ?? ""} className="absolute inset-0 overflow-hidden">
              <motion.div style={{ y: reduce ? 0 : drift }} className="absolute inset-x-0 -top-[6%] h-[112%] will-change-transform">
                {previous && <Media src={previous.imageSrc} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />}
                <motion.div
                  key={slide.round}
                  initial={reduce ? false : { clipPath: hidden }}
                  animate={play ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
                  transition={{ duration: kit.slow, ease: kit.easeInOut, delay: slide.round === 0 ? 0.3 : 0 }}
                  className="absolute inset-0 overflow-hidden"
                >
                  <MotionMedia
                    src={current.imageSrc}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    initial={reduce ? false : { scale: 1.08 }}
                    animate={play ? { scale: 1 } : undefined}
                    transition={{ duration: kit.slow, ease: kit.ease, delay: slide.round === 0 ? 0.3 : 0 }}
                    className="absolute inset-0 size-full object-cover"
                  />
                </motion.div>
              </motion.div>
            </div>
            {l.chip && (
              <div className="absolute right-[0.875rem] top-[0.875rem] flex items-center gap-[0.5rem] bg-deep px-[0.5rem] py-[0.375rem] text-deep-foreground">
                <div aria-hidden="true" className="grid size-[1.1rem] place-items-center bg-secondary">
                  <div className="size-[0.4rem] bg-deep" />
                </div>
                <p className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-none">{l.chip}</p>
              </div>
            )}
          </NudgeFrame>
          {l.caption && (
            <motion.p
              initial={reduce ? false : { scale: 0.6, rotate: -10, opacity: 0 }}
              whileInView={{ scale: 1, rotate: -2, opacity: 1 }}
              viewport={{ once: true }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 16, delay: 0.5 }}
              className="mr-[clamp(0.5rem,3vw,2rem)] bg-muted px-[1rem] py-[0.5rem] font-[family-name:var(--font-script,var(--font-heading))] text-[length:var(--text-h3)] leading-[1.1] text-foreground"
            >
              {l.caption}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactFramedWindow;
