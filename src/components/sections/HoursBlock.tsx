import { hours } from "@config/business-hours";

export function HoursBlock() {
  return (
    <div>
      <h3 className="mb-3 font-body text-[.75rem] font-semibold uppercase leading-normal tracking-[.16em] text-brand">
        Business hours
      </h3>
      <dl className="m-0">
        {hours.rows.map((r) => (
          <div
            key={r.days}
            className="flex justify-between gap-4 border-b border-hairline py-2.5"
          >
            <dt>{r.days}</dt>
            <dd className="m-0 text-right font-semibold">{r.hours}</dd>
          </div>
        ))}
      </dl>
      <p className="mb-0 mt-4 text-sm text-ink/65">{hours.note}</p>
    </div>
  );
}
