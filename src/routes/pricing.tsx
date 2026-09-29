import { createFileRoute, redirect } from "@tanstack/react-router";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import {
  PricingHero,
  PricingPlans,
  InfrastructurePricing,
  IncludedChecklist,
  PricingFAQ,
  PricingCTA,
} from "@/components/pricing/PricingSections";

// Import the new calculator component
import { TechnologyCostCalculator } from "@/components/pricing/TechnologyCostCalculator";

const TITLE = "Pricing — Enterprise Subscriptions Per House | Smart Poultry";
const DESCRIPTION =
  "Smart Poultry annual enterprise pricing from SAR 1,200 to SAR 1,600 per poultry house per year, plus transparent infrastructure guidance and everything included in every subscription.";

export const Route = createFileRoute("/pricing")({
  beforeLoad: () => {
    throw redirect({
      to: "/",
    });
  },

  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/pricing" }],
  }),

  component: PricingPage,
});

function PricingPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-brand selection:text-primary-foreground">
      <SiteHeader />

      <main>
        <PricingHero />
        <TechnologyCostCalculator />
        <PricingPlans />
        <InfrastructurePricing />
        <IncludedChecklist />
        <PricingFAQ />
        <PricingCTA />
      </main>

      <SiteFooter />
    </div>
  );
}