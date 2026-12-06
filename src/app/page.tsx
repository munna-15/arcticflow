import { pageMetadata } from "@/lib/metadata";
import { HomeHero } from "@/components/sections/HomeHero";
import { Trust } from "@/components/sections/Trust";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { Emergency } from "@/components/sections/Emergency";
import { Process } from "@/components/sections/Process";
import { ProjectsPreview } from "@/components/sections/ProjectsPreview";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { TestimonialsSection } from "@/components/sections/Testimonials";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = pageMetadata("home");

export default function HomePage() {
  return (
    <>
      <HomeHero />
      {/* <Trust /> */}
      <ServicesOverview />
      <WhyChoose />
      <Emergency />
      <Process />
      <ProjectsPreview />
      <BeforeAfterSection />
      <TestimonialsSection />
      <ServiceArea />
      <FaqSection />
      <FinalCta />
    </>
  );
}
