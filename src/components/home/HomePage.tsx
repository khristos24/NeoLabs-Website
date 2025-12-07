import { HeroSection } from './HeroSection';
import { ServiceHighlights } from './ServiceHighlights';
import { ClientSpotlight } from './ClientSpotlight';
import { InHouseProjects } from './InHouseProjects';
import { PartnershipLogos } from './PartnershipLogos';
import { FooterCTA } from './FooterCTA';

export function HomePage() {
  return (
    <div className="bg-white">
      <HeroSection />
      <ServiceHighlights />
      <ClientSpotlight />
      <InHouseProjects />
      <PartnershipLogos />
      <FooterCTA />
    </div>
  );
}
