import { faqs } from "@config/faqs";
import { Icon } from "@/components/ui/Icon";

export function FaqList({ ids }: { ids?: string[] }) {
  const list = ids ? faqs.filter((f) => ids.includes(f.id)) : faqs;
  return (
    <div>
      {list.map((f) => (
        <details
          key={f.id}
          className="group border-b border-hairline first:border-t first:border-t-ink/30"
        >
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-1 py-4 font-head text-[1.2rem] font-normal leading-snug transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
            <span>{f.question}</span>
            <Icon
              name="chevron"
              size={20}
              className="text-accent transition-transform duration-300 group-open:rotate-180"
            />
          </summary>
          <div className="px-1 pb-6 text-ink/80">
            <p className="mb-0 max-w-[60ch]">{f.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
