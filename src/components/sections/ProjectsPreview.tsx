import { home } from "@config/home";
import { site } from "@config/site";
import { projects, projectsDisclosure } from "@config/projects";
import { getImage } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectGallery } from "./ProjectGallery";

/*
 * Server component. getImage() uses node:fs, so it runs here and the plain
 * result ({ src, alt, ready }) is passed to the client gallery.
 */
export function ProjectsPreview() {
  const p = home.projects;

  const items = projects.slice(0, 3).map((x) => ({
    id: x.id,
    title: x.title,
    category: x.category,
    location: x.location,
    description: x.description,
    image: getImage(x.image),
  }));

  return (
    <section aria-labelledby="pp-h" className="section-y bg-paper-warm">
      <div className="container-x">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10 lg:mb-12">
          <div className="max-w-2xl [&>div>header]:mb-0">
            <SectionHeading
              eyebrow={p.eyebrow}
              title={p.title}
              id="pp-h"
              index="04"
            />
          </div>
          <Reveal className="hidden sm:block">
            <Button href="/projects/" variant="outline" icon="arrow">
              All projects
            </Button>
          </Reveal>
        </div>

        <Reveal>
          <ProjectGallery
            variant="expand"
            items={items}
            showDemo={Boolean(site.isDemo)}
          />
        </Reveal>

        <Reveal className="mt-6 sm:hidden">
          <Button
            href="/projects/"
            variant="outline"
            icon="arrow"
            className="w-full"
          >
            All projects
          </Button>
        </Reveal>

        <p className="mb-0 mt-6 text-sm text-ink/65 sm:mt-8">
          {projectsDisclosure}
        </p>
      </div>
    </section>
  );
}
