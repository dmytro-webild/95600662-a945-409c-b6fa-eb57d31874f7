import DottedGlobeHero from "@/components/showcase/DottedGlobeHero";

type Cta = { text: string; href?: string };
type Avatar = { imageSrc: string; imageAlt?: string };

type HeroCanvasNameProps = {
  note?: string;
  title?: string;
  headlineWords?: string[];
  notes?: string[];
  status?: string;
  description?: string;
  primaryButton?: Cta;
  tags?: string[];
  avatars?: Avatar[];
  timeZone?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const HeroCanvasName = ({
  note = "AGENCY",
  title = "JOAURA",
  status = "Now Booking Q3",
  description = "Custom web design, e-commerce stores, digital growth & full package solutions engineered for Quebec brands.",
  primaryButton = { text: "Start Project", href: "#contact" },
  tags = ["Web Design", "E-Commerce", "Digital Growth", "Full Package"],
  ariaLabel = "Hero section",
  className = "",
}: HeroCanvasNameProps) => {
  const titleLines = [title, ...(tags.length > 0 ? [tags.join(" & ")] : [])];
  const tagText = `${status} • ${tags.join(" • ")}`;

  return (
    <DottedGlobeHero
      ariaLabel={ariaLabel}
      note={note}
      tag={tagText}
      titleLines={titleLines}
      description={description}
      primaryButton={primaryButton}
      secondaryButton={{ text: "View Portfolio", href: "#gallery" }}
      className={className}
    />
  );
};

export default HeroCanvasName;
