import HeroCanvasName from "@/components/sections/hero/HeroCanvasName";
import GalleryFolderStack from "@/components/sections/gallery/GalleryFolderStack";
import ServicesCanvasBoard from "@/components/sections/features/ServicesCanvasBoard";
import TeamPolaroidWall from "@/components/sections/team/TeamPolaroidWall";
import ProcessTiltTrack from "@/components/sections/features/ProcessTiltTrack";
import PricingFolderTabs from "@/components/sections/pricing/PricingFolderTabs";
import TestimonialCommentCards from "@/components/sections/testimonial/TestimonialCommentCards";
import FaqCommentThreads from "@/components/sections/faq/FaqCommentThreads";
import ContactFramedWindow from "@/components/sections/contact/ContactFramedWindow";
import LoaderTypingBubble from "@/components/loaders/LoaderTypingBubble";

export default function HomePage() {
  return (
    <>
      <LoaderTypingBubble
        word="Hello."
      />

      <div id="hero" data-webild-section="HeroCanvasName" data-webild-section-id="HeroCanvasName-1" data-section="hero" data-scene>
        <HeroCanvasName
          note="AGENCY"
          title="JOAURA"
          notes={[
            "Web Design & Growth",
            "Montreal, Quebec"
          ]}
          status="Now Booking Q3"
          description="Custom business websites & digital growth strategies engineered for Montreal and Quebec brands."
          primaryButton={{
            text: "Start Project",
            href: "#contact"
          }}
          tags={[
            "Web Design",
            "Digital Growth"
          ]}
          avatars={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-confident-male-employee-white-collar-shirt-smiling-camera-standing-selfassured-agai_1258-112592.jpg?_wi=1",
              imageAlt: "Closeup of confident male employee in white collar shirt smiling at camera"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-smiley-man-posing_23-2149271087.jpg?_wi=1",
              imageAlt: "Medium shot smiley man posing"
            }
          ]}
          timeZone="America/Toronto"
          introDelay={1.6}
        />
      </div>

      <div id="services" data-webild-section="ServicesCanvasBoard" data-webild-section-id="ServicesCanvasBoard-1" data-section="services">
        <ServicesCanvasBoard />
      </div>

      <div id="gallery" data-webild-section="GalleryFolderStack" data-webild-section-id="GalleryFolderStack-1" data-section="gallery" data-scene>
        <GalleryFolderStack />
      </div>

      <div id="founder" data-webild-section="TeamPolaroidWall" data-webild-section-id="TeamPolaroidWall-1" data-section="team">
        <TeamPolaroidWall />
      </div>

      <div id="process" data-webild-section="ProcessTiltTrack" data-webild-section-id="ProcessTiltTrack-1" data-section="process" data-scene>
        <ProcessTiltTrack />
      </div>

      <div id="pricing" data-webild-section="PricingFolderTabs" data-webild-section-id="PricingFolderTabs-1" data-section="pricing">
        <PricingFolderTabs />
      </div>

      <div id="testimonial" data-webild-section="TestimonialCommentCards" data-webild-section-id="TestimonialCommentCards-1" data-section="testimonial">
        <TestimonialCommentCards
          note="Client Feedback"
          title="What Quebec Businesses Say"
          items={[
            {
              quote: "JOAURA transformed our web presence completely. Qualified leads grew significantly within the first month after launch.",
              name: "Chloe Turner",
              company: "Montreal Business Owner",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-young-woman-manager-works-office-uses-laptop-works-from-coworking-space_1258-195298.jpg",
              imageAlt: "Portrait of smiling business manager",
              count: 5
            },
            {
              quote: "The responsive website redesign surpassed our expectations. Professional 1-on-1 execution from start to finish.",
              name: "James Bennett",
              company: "Laval Construction",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-confident-male-employee-white-collar-shirt-smiling-camera-standing-selfassured-agai_1258-112592.jpg?_wi=2",
              imageAlt: "Closeup of confident male client",
              count: 5
            },
            {
              quote: "Their local SEO strategy boosted our search visibility in Longueuil dramatically. Outstanding digital partner.",
              name: "Abigail Murphy",
              company: "Longueuil Dental Clinic",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-smiley-man-posing_23-2149271087.jpg?_wi=2",
              imageAlt: "Clinic owner smiling",
              count: 5
            },
            {
              quote: "Working directly with the founder was seamless. Our new e-commerce site delivers outstanding speed and conversion.",
              name: "Nathan Carter",
              company: "Quebec Retailer",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-confident-male-employee-white-collar-shirt-smiling-camera-standing-selfassured-agai_1258-112592.jpg?_wi=3",
              imageAlt: "E-commerce client posing",
              count: 5
            }
          ]}
          cardLabel="Review"
        />
      </div>

      <div id="faq" data-webild-section="FaqCommentThreads" data-webild-section-id="FaqCommentThreads-1" data-section="faq">
        <FaqCommentThreads
          title="Frequently Asked Questions"
          avatarSrc="https://img.b2bpic.net/free-photo/smiling-happily-with-hand-hip-confident-positive-proud-friendly-attitude_1194-633391.jpg"
          avatarAlt="friendly advisor smiling"
          items={[
            {
              title: "What is the typical project timeline?",
              description: "Most Essentials and Professional websites are completed in 3 to 6 weeks, depending on content availability and custom feature scope.",
              reactions: 5
            },
            {
              title: "Do you offer bilingual English and French web development?",
              description: "Yes! All websites can be engineered with localized English and French language switching tailored for the Quebec market.",
              reactions: 8
            },
            {
              title: "Do I own my website and code upon completion?",
              description: "100% yes. Once paid in full, all custom code, assets, and website content are completely owned by your business.",
              reactions: 7
            },
            {
              title: "How do recurring costs work?",
              description: "Development fees are transparent flat one-time CAD rates. Hosting, technical maintenance, and ongoing SEO are billed separately so you stay in total control.",
              reactions: 6
            },
            {
              title: "What local SEO services are included?",
              description: "We optimize site architecture, page title metadata, speed metrics, Google Business profiles, and local Quebec target keywords.",
              reactions: 9
            },
            {
              title: "Will I work directly with the founder?",
              description: "Yes! You communicate directly with Jordan Morales, Founder & Lead Developer, ensuring 1-on-1 personal accountability.",
              reactions: 10
            }
          ]}
          headerLabel="FAQ"
          askerLabel="Client Q&A"
        />
      </div>

      <div id="contact" data-webild-section="ContactFramedWindow" data-webild-section-id="ContactFramedWindow-1" data-section="contact">
        <ContactFramedWindow />
      </div>
    </>
  );
}
