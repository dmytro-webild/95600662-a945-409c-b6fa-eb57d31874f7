import { Outlet } from "react-router-dom";
import NavbarTabStrip from "@/components/navbars/NavbarTabStrip";
import FooterRulerIndex from "@/components/sections/footer/FooterRulerIndex";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="outline" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarTabStrip
          brand="JOAURA"
          navItems={[
            {
              name: "Home",
              href: "#hero"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Portfolio",
              href: "#gallery"
            },
            {
              name: "Fast Delivery",
              href: "#process"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Start Project",
            href: "#contact"
          }}
          introDelay={1.6}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="outline" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterRulerIndex
          wordmark="JOAURA"
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#hero"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Portfolio",
                  href: "#gallery"
                },
                {
                  text: "Fast Delivery",
                  href: "#process"
                },
                {
                  text: "Pricing",
                  href: "#pricing"
                },
                {
                  text: "Contact",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Agency",
              links: [
                {
                  text: "Our Team",
                  href: "#team"
                },
                {
                  text: "Client Stories",
                  href: "#testimonial"
                },
                {
                  text: "FAQ",
                  href: "#faq"
                },
                {
                  text: "Inquiries",
                  href: "#contact"
                }
              ]
            }
          ]}
          city="Montreal"
          timeZone="America/Toronto"
          copyright="© 2026 JOAURA. All rights reserved."
          backToTop="Back to top"
        />
      </footer>
    </div>
  );
}
