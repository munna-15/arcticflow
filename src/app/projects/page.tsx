import { pageMetadata } from "@/lib/metadata";
import { pages } from "@config/pages";
import {
  projects,
  projectCategories,
  projectsDisclosure,
} from "@config/projects";
import { site } from "@config/site";
import { getImage } from "@/lib/images";
import { ProjectsHero } from "@/components/heroes/ProjectsHero";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { TestimonialsSection } from "@/components/sections/Testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = pageMetadata("projects");

export default function ProjectsPage() {
  const p = pages.projects;
  const items = projects.map((x) => ({
    id: x.id,
    title: x.title,
    category: x.category,
    location: x.location,
    description: x.description,
    image: getImage(x.image),
  }));
  return (
    <>
      <ProjectsHero />
      <section aria-labelledby="pg-h" className="section-y">
        <div className="container-x">
          <SectionHeading
            eyebrow={p.gallery.eyebrow}
            title={p.gallery.title}
            id="pg-h"
            index="01"
          />
          <ProjectGallery
            items={items}
            categories={projectCategories}
            showDemo={site.isDemo}
          />
          <p className="mt-8 text-sm text-ink/65">{projectsDisclosure}</p>
        </div>
      </section>
      <BeforeAfterSection {...p.beforeAfter} warm />
      <TestimonialsSection {...p.feedback} />
    </>
  );
}
