import { site } from "@config/site";

export function DemoBar() {
  if (!site.isDemo) return null;
  return (
    <div className="border-b border-hairline-light bg-[#050d17] py-2 text-center text-xs leading-snug text-white/70">
      <div className="container-x flex items-center justify-center gap-2.5">
        <span
          aria-hidden="true"
          className="size-1.5 flex-none rounded-full bg-accent"
        />
        <p className="mb-0">{site.demoNotice}</p>
      </div>
    </div>
  );
}
