import { pages } from "@config/pages";
import { projects, projectCategories } from "@config/projects";
import { PageHero } from "@/components/ui/PageHero";

export function ProjectsHero() {
  const h = pages.projects.hero;
  const categories = projectCategories.filter((c) => c !== "All");

  return (
    <PageHero
      eyebrow={h.eyebrow}
      titleLines={h.titleLines}
      body={h.body}
      image={h.image}
      next="white"
      footer={
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <p className="mb-0 flex items-baseline gap-2 text-sm text-ink/65">
            <span className="numeral text-3xl leading-none text-brand">
              {String(projects.length).padStart(2, "0")}
            </span>
            illustrative projects
          </p>
          <ul className="m-0 flex list-none flex-wrap gap-2 border-ink/10 p-0 md:border-l md:pl-6">
            {categories.map((c) => (
              <li
                key={c}
                className="rounded-full bg-navy/5 px-3.5 py-1.5 text-xs font-medium text-navy"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      }
    />
  );
}
