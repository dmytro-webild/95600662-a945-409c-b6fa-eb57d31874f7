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
          description="Custom websites driving digital growth for Montreal brands."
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
              imageAlt: "Closeup of confident male employee in white collar shirt smiling at camera standing selfassured agai"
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

      <div id="gallery" data-webild-section="GalleryFolderStack" data-webild-section-id="GalleryFolderStack-1" data-section="gallery" data-scene>
        <GalleryFolderStack
          note="Selected Concepts"
          title="Featured Work"
          description="Explore custom design concepts crafted for growing Montreal businesses."
          tabLabel="Concept"
          linkText="View Concept"
          fileLabel=""
          items={[
            {
              title: "Apex Build Co.",
              date: "Concept 2026",
              description: "High-converting modern interface for commercial builders and general contractors.",
              tags: [
                "Construction",
                "Lead Gen"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-prism-light-concept_23-2148599266.jpg",
              imageAlt: "beautiful prism light refraction concept",
              href: "#contact"
            },
            {
              title: "Lumière Spa",
              date: "Concept 2026",
              description: "Editorial digital experience tailored for luxury wellness and esthetics clinics.",
              tags: [
                "Beauty & Spa",
                "Branding"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-prism-light-deflection_23-2148599264.jpg",
              imageAlt: "beautiful prism light deflection concept",
              href: "#contact"
            },
            {
              title: "Bistro Moderne",
              date: "Concept 2026",
              description: "Interactive restaurant website design with online menu and table reservations.",
              tags: [
                "Restaurant",
                "UI Design"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-prism-light-concept_23-2148599230.jpg",
              imageAlt: "beautiful prism light concept",
              href: "#contact"
            },
            {
              title: "Vanguard Realty",
              date: "Concept 2026",
              description: "Sleek real estate platform engineered to capture high-value property buyers.",
              tags: [
                "Real Estate",
                "SEO Strategy"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/prism-dispersing-light-concept_23-2148599209.jpg",
              imageAlt: "prism dispersing light concept",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesCanvasBoard" data-webild-section-id="ServicesCanvasBoard-1" data-section="services">
        <ServicesCanvasBoard
          title="Core Services"
          items={[
            {
              title: "Web Design",
              description: "Custom business websites and responsive layouts built to drive leads.",
              tags: [
                "Custom Sites",
                "Landing Pages",
                "Redesigns"
              ],
              href: "#contact"
            },
            {
              title: "Digital Growth",
              description: "Search engine optimization and local strategy to expand reach.",
              tags: [
                "Organic SEO",
                "Local Search",
                "Visibility"
              ],
              href: "#contact"
            },
            {
              title: "E-Commerce",
              description: "Tailored online stores focused on seamless checkout and conversion.",
              tags: [
                "Online Stores",
                "UX Design",
                "Conversions"
              ],
              href: "#contact"
            },
            {
              title: "Optimization",
              description: "Continuous performance tuning and audits for long-term growth.",
              tags: [
                "Speed Audits",
                "CRO Tuning",
                "Maintenance"
              ],
              href: "#contact"
            }
          ]}
          linkText="Start Project"
        />
      </div>

      <div id="team" data-webild-section="TeamPolaroidWall" data-webild-section-id="TeamPolaroidWall-1" data-section="team">
        <TeamPolaroidWall
          note="Montreal team"
          title="Meet Our Team"
          items={[
            {
              title: "Jordan Morales",
              description: "Founder & Lead Designer",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-businessman-sitting-desk-table-business-company-office_482257-16773.jpg?_wi=1",
              imageAlt: "Portrait of smiling businessman sitting at desk table in business company office"
            },
            {
              title: "Olivia Ramirez",
              description: "Digital Growth Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/smiley-tattoo-artist-indoors-side-view_23-2149445974.jpg",
              imageAlt: "Smiley tattoo artist indoors side view"
            },
            {
              title: "Nathan Carter",
              description: "Senior Web Developer",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-young-businessman-looking-camera-application-develop_1163-5298.jpg",
              imageAlt: "Smiling young businessman looking at camera, application develop"
            },
            {
              title: "Abigail Murphy",
              description: "UX Strategy Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-businesswoman-posing-with-coffee_23-2148452691.jpg",
              imageAlt: "Portrait of businesswoman posing with coffee"
            },
            {
              title: "James Bennett",
              description: "SEO & Analytics Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-man-posing-near-window_23-2148718061.jpg",
              imageAlt: "Medium shot man posing near window"
            },
            {
              title: "Chloe Turner",
              description: "Client Success Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-beautiful-businesswoman-looking-camera_1163-5394.jpg",
              imageAlt: "Smiling beautiful businesswoman looking at camera"
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessTiltTrack" data-webild-section-id="ProcessTiltTrack-1" data-section="process" data-scene>
        <ProcessTiltTrack
          note="Our Workflow"
          title="The JOAURA Process"
          stepLabel="Phase"
          fileLabel="Process"
          items={[
            {
              title: "Discovery",
              description: "Uncovering your goals, audience, and market potential.",
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-designing-layout_53876-94872.jpg",
              imageAlt: "Businessman designing layout"
            },
            {
              title: "Strategy",
              description: "Mapping site architecture, user journeys, and growth goals.",
              imageSrc: "https://img.b2bpic.net/free-photo/webpage-content-design-website-icon_53876-120651.jpg",
              imageAlt: "Webpage Content Design Website Icon"
            },
            {
              title: "Design",
              description: "Crafting editorial typography, layouts, and brand identity.",
              imageSrc: "https://img.b2bpic.net/free-photo/web-page-design-user-interface-template-copy-space_53876-120721.jpg",
              imageAlt: "Web Page Design User Interface Template Copy Space"
            },
            {
              title: "Development",
              description: "Engineering fast, SEO-optimized, and responsive web pages.",
              imageSrc: "https://img.b2bpic.net/free-photo/extreme-close-up-shot-lines-code-displayed-computer-monitors_482257-94050.jpg",
              imageAlt: "Extreme close up shot of lines of code displayed on computer monitors"
            },
            {
              title: "Launch",
              description: "Testing, optimizing conversion, and publishing your site.",
              imageSrc: "https://img.b2bpic.net/free-photo/financial-application-ui-pc-screen-showing-company-revenue_482257-119232.jpg",
              imageAlt: "Financial application UI on PC screen showing company revenue"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFolderTabs" data-webild-section-id="PricingFolderTabs-1" data-section="pricing">
        <PricingFolderTabs
          note="Packages"
          title="Simple Investment"
          items={[
            {
              label: "Essentials",
              title: "Essentials",
              price: "$2,500+",
              period: "/project",
              description: "Perfect for small business start-ups.",
              features: [
                "Responsive Layout",
                "Basic SEO",
                "6 Months Support"
              ],
              button: {
                text: "Start Now",
                href: "#contact"
              }
            },
            {
              label: "Professional",
              title: "Professional",
              price: "$5,000+",
              period: "/project",
              description: "Ideal for established business brands.",
              features: [
                "Custom Design",
                "Full SEO Package",
                "Performance Optimization"
              ],
              button: {
                text: "Start Now",
                href: "#contact"
              }
            },
            {
              label: "Custom",
              title: "Custom",
              price: "Quote",
              period: "",
              description: "Scalable growth for your business.",
              features: [
                "E-commerce Functionality",
                "Growth Strategy",
                "Ongoing Optimization"
              ],
              button: {
                text: "Contact Us",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialCommentCards" data-webild-section-id="TestimonialCommentCards-1" data-section="testimonial">
        <TestimonialCommentCards
          note="Client Notes"
          title="Client Feedback"
          items={[
            {
              quote: "JOAURA transformed our web presence completely. Qualified leads grew significantly within the first month after launch.",
              name: "Chloe Turner",
              company: "Montreal Boutique",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-young-woman-manager-works-office-uses-laptop-works-from-coworking-space_1258-195298.jpg",
              imageAlt: "Portrait of smiling young woman manager works in office uses laptop works from coworking space",
              count: 5
            },
            {
              quote: "The responsive website redesign surpassed our expectations. Professional team and flawless execution from start to finish.",
              name: "James Bennett",
              company: "Laval Construction",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-confident-male-employee-white-collar-shirt-smiling-camera-standing-selfassured-agai_1258-112592.jpg?_wi=2",
              imageAlt: "Closeup of confident male employee in white collar shirt smiling at camera standing selfassured agai",
              count: 4
            },
            {
              quote: "Their search engine optimization strategy boosted our local visibility in Longueuil dramatically. Highly recommended agency.",
              name: "Abigail Murphy",
              company: "Longueuil Clinic",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-smiley-man-posing_23-2149271087.jpg?_wi=2",
              imageAlt: "Medium shot smiley man posing",
              count: 6
            },
            {
              quote: "Working with JOAURA was seamless. Our new e-commerce site delivers outstanding speed and modern user experience.",
              name: "Nathan Carter",
              company: "Quebec Retailer",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-confident-male-employee-white-collar-shirt-smiling-camera-standing-selfassured-agai_1258-112592.jpg?_wi=3",
              imageAlt: "Closeup of confident male employee in white collar shirt smiling at camera standing selfassured agai",
              count: 3
            },
            {
              quote: "Their digital growth strategy gave us a continuous stream of qualified business inquiries. Outstanding partner in Quebec.",
              name: "Olivia Ramirez",
              company: "Montreal Services",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-businessman-sitting-desk-table-business-company-office_482257-16773.jpg?_wi=2",
              imageAlt: "Portrait of smiling businessman sitting at desk table in business company office",
              count: 5
            }
          ]}
          cardLabel="Feedback"
        />
      </div>

      <div id="faq" data-webild-section="FaqCommentThreads" data-webild-section-id="FaqCommentThreads-1" data-section="faq">
        <FaqCommentThreads
          title="Frequently Asked"
          avatarSrc="https://img.b2bpic.net/free-photo/smiling-happily-with-hand-hip-confident-positive-proud-friendly-attitude_1194-633391.jpg"
          avatarAlt="smiling happily with a hand on hip and confident positive proud and friendly attitude"
          items={[
            {
              title: "What is the typical timeline?",
              description: "Most projects are completed within 4-8 weeks depending on scope.",
              reactions: 3
            },
            {
              title: "Do you offer hosting?",
              description: "We guide you through the hosting process to ensure maximum site speed.",
              reactions: 5
            },
            {
              title: "Are revisions included?",
              description: "We provide two rounds of feedback during the design stage.",
              reactions: 2
            },
            {
              title: "Do I own my website?",
              description: "Yes, once paid in full, your website and content are 100% yours.",
              reactions: 4
            },
            {
              title: "What SEO services are included?",
              description: "We optimize site architecture, meta keywords, page speed, and local SEO to increase search ranking.",
              reactions: 6
            },
            {
              title: "How does project pricing work?",
              description: "Our custom website packages start at $2,500+ with tailored options available for growth strategies.",
              reactions: 3
            }
          ]}
          headerLabel="Question"
          askerLabel="Client FAQ"
        />
      </div>

      <div id="contact" data-webild-section="ContactFramedWindow" data-webild-section-id="ContactFramedWindow-1" data-section="contact">
        <ContactFramedWindow
          title="Start Your Project"
          submitText="Send Inquiry"
          successText="Thank you. We will respond within 24 hours."
          caption="Montreal studio workspace"
          chip="MONTREAL.QC"
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/professional-employee-analyzing-business-data-pc-copy-space-screen_482257-122713.jpg",
              imageAlt: "Professional employee analyzing business data on pc next to copy space screen"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/prism-dispersing-light-concept_23-2148599290.jpg",
              imageAlt: "Prism dispersing the light concept"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/person-holding-white-smartphone-screen-mockup_9975-133800.jpg",
              imageAlt: "Person Holding a White Smartphone Screen Mockup"
            }
          ]}
          nameLabel="Full Name"
          emailLabel="Work Email"
          extraLabel="Company Name"
          messageLabel="Project Details"
          sendingText="Sending inquiry..."
          errorText="Submission failed. Please try again."
        />
      </div>
    </>
  );
}
