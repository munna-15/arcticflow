import { Media } from "@/components/ui/Media";

export function PageHero({
  eyebrow,
  title,
  body,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-navy-deep py-12 text-white md:py-[4.5rem]">
      <div className="container-x grid items-center gap-8 md:grid-cols-[1.1fr_1fr] md:gap-16">
        <div>
          <p className="eyebrow text-brand-soft">{eyebrow}</p>
          <h1 className="text-[clamp(2rem,4.8vw,3.5rem)] text-white">{title}</h1>
          <p className="max-w-lg text-xl text-white/85">{body}</p>
          {children}
        </div>
        <Media name={image} priority sizes="(min-width:768px) 45vw, 100vw" className="relative aspect-[16/10] rounded-brand" />
      </div>
    </section>
  );
}
