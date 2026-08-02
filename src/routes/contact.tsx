import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import {
  ContactHero,
  ContactMain,
  WhyContact,
  ContactMap,
  ContactCTA,
} from "@/components/contact/ContactSections";

const TITLE = "Contact Smart Poultry — Talk to Our Enterprise Team";
const DESCRIPTION =
  "Contact the Alareeb ICT Smart Poultry division to book a live demo, request a technical consultation or scope an enterprise pilot project for your poultry operation.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-brand selection:text-primary-foreground">
      <SiteHeader />
      <main>
        <ContactHero />
        <ContactMain />
        <WhyContact />
        <ContactMap />
        <ContactCTA />
      </main>
      <SiteFooter />
    </div>
  );
}
