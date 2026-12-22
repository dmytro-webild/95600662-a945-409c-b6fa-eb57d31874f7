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
  note = "ACCESSIBLE FAST-DELIVERY WEB DESIGN",
  title = "JOAURA",
  status = "2–5 Business Day Delivery",
  description = "Custom website design & digital growth strategies engineered for small businesses, freelancers, trades & startups. Premium agency visual quality at accessible CAD prices.",
  primaryButton = { text: "View Packages (Starting at $499 CAD)", href: "#pricing" },
  tags = ["Web Design", "Digital Growth"],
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
