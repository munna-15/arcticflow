import { home } from "@config/home";
import { testimonials, testimonialsDisclosure } from "@config/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TestimonialsSection({
  eyebrow = home.testimonials.eyebrow,
  title = home.testimonials.title,
}: {
  eyebrow?: string;
  title?: string;
}) {
  return (
    <section aria-labelledby="te-h" className="section-y bg-navy text-white">
      <div className="container-x">
        <SectionHeading eyebrow={eyebrow} title={title} id="te-h" light />
        <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {testimonials.map((t) => (
            <li key={t.id}>
              <blockquote className="m-0 h-full border-l-[3px] border-accent bg-white/6 p-6">
                <p className="font-head text-xl leading-snug text-white">&ldquo;{t.quote}&rdquo;</p>
                <footer className="grid text-sm text-white/70">
                  <strong className="text-white">{t.label}</strong>
                  <span>{t.context}</span>
                </footer>
              </blockquote>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-white/70">{testimonialsDisclosure}</p>
      </div>
    </section>
  );
}
