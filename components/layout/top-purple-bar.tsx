import { CallIcon, Mail01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Socials from "./socials";

export default function TopPurpleBar() {
  return (
    <div className="bg-primary hidden px-10 py-5 text-sm text-white md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <div className="flex items-center gap-12">
          <a
            href="tel:+2348000000000"
            className="inline-flex items-center gap-2 transition-opacity hover:opacity-80"
          >
            <HugeiconsIcon icon={CallIcon} className="size-4.5" />
            (225) 555- 0118
          </a>
          <a
            href="mailto:support@farmcourt.com"
            className="inline-flex items-center gap-2 transition-opacity hover:opacity-80"
          >
            <HugeiconsIcon icon={Mail01Icon} className="size-4.5" />
            support@farmcourt.com
          </a>
        </div>
        <div className="flex items-center gap-4 [&_a]:transition-opacity [&_a]:hover:opacity-80 [&_svg]:size-4.5">
          <span>Follow us:</span>
          <Socials />
        </div>
      </div>
    </div>
  );
}
