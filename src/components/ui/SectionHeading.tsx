import { Reveal } from "@/components/motion/Reveal";
import { Emphasis } from "./Emphasis";

export function SectionHeading({
  eyebrow,
  title,
  id,
  light = false,
  index,
}: {
  eyebrow: string;
  title: string;
  id?: string;
  light?: boolean;
  /** Optional editorial section number, e.g. "01". */
  index?: string;
}) {
  return (
    <Reveal className="mb-9">
      <header>
        <p className={`eyebrow ${light ? "text-brand-soft" : "text-brand"}`}>
          {index && (
            <span className="numeral text-base normal-case tracking-normal">
              {index}
            </span>
          )}
          {eyebrow}
        </p>
        <h2 id={id} className={`mb-0 ${light ? "text-white" : ""}`}>
          <Emphasis text={title} />
        </h2>
      </header>
    </Reveal>
  );
}
