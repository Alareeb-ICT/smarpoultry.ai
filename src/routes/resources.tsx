import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import {
  ResourcesHero,
  FeaturedVideo,
  SuccessStoryResource,
  SolutionBriefResource,
  ResourcesCTA,
} from "@/components/resources/ResourcesSections";

const TITLE = "Resources — Video, Success Story & Solution Brief | Smart Poultry";
const DESCRIPTION =
  "Watch Smart Poultry in action, read the 16-house commercial deployment success story, and download the technology solution brief in English or Arabic.";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/resources" }],
  }),
  component: ResourcesPage,
});

function ResourcesPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader />
      <main>
        <ResourcesHero />
        <FeaturedVideo />
        <SuccessStoryResource />
        <SolutionBriefResource />
        <ResourcesCTA />
      </main>
      <SiteFooter />
    </div>
  );
}
