import { contact } from "@config/contact";
import { navigation } from "@config/navigation";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";

export function MobileBar() {
  return (
    <div
      role="region"
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1.4fr] gap-2 border-t border-hairline-light bg-navy-deep/95 px-3 pt-2.5 pb-[calc(.6rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
    >
      <Button
        href={contact.phoneHref}
        variant="ghost"
        size="sm"
        className="min-h-12"
      >
        <Icon name="phone" size={18} />
        {navigation.mobileBar.call}
      </Button>
      <Button href="/contact/" size="sm" icon="arrow" className="min-h-12">
        {navigation.mobileBar.request}
      </Button>
    </div>
  );
}
