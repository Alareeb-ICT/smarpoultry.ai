import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import {
  SuccessHero,
  CustomerOverview,
  DeploymentOverview,
  InfrastructureDeployed,
  DeploymentArchitecture,
  InstallationGallery,
  WhatWasConnected,
  OperationalBenefits,
  WhyThisMatters,
  FutureVision,
  SuccessCTA,
} from "@/components/success/SuccessSections";

const TITLE = "Success Stories — CAAPP Enterprise Deployment | Smart Poultry";
const DESCRIPTION =
  "See how Smart Poultry was deployed across 16 commercial poultry houses at CAAPP in Saudi Arabia — LoRaWAN sensing, cloud platform, AI analytics and Power BI dashboards in live production.";

export const Route = createFileRoute("/success-stories")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/success-stories" }],
  }),
  component: SuccessStoriesPage,
});

function SuccessStoriesPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-brand selection:text-primary-foreground">
      <SiteHeader />
      <main>
        <SuccessHero />
        <CustomerOverview />
        <DeploymentOverview />
        <InfrastructureDeployed />
        <DeploymentArchitecture />
        <InstallationGallery />
        <WhatWasConnected />
        <OperationalBenefits />
        <WhyThisMatters />
        <FutureVision />
        <SuccessCTA />
      </main>
      <SiteFooter />
    </div>
  );
}
