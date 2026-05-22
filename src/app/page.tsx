import { FeaturedArtifactsSection } from "@/components/home/featured-artifacts-section";
import { HeroSection } from "@/components/home/hero-section";
import { StoriesEventsSection } from "@/components/home/stories-events-section";
import { VirtualToursSection } from "@/components/home/virtual-tours-section";

export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection />
      <FeaturedArtifactsSection />
      <VirtualToursSection />
      <StoriesEventsSection />
    </main>
  );
}
