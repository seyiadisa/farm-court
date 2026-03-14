import { InstagramIcon, NewTwitterIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export default function Socials() {
  return (
    <div className="flex items-center gap-3">
      <a href="#" aria-label="Instagram">
        <HugeiconsIcon icon={InstagramIcon} />
      </a>
      <a href="#" aria-label="Twitter/X">
        <HugeiconsIcon icon={NewTwitterIcon} />
      </a>
      <a href="#" aria-label="Facebook">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
        >
          <path
            fill="currentColor"
            d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z"
          />
        </svg>
      </a>
      <a href="#" aria-label="LinkedIn">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
        >
          <path
            fill="currentColor"
            d="M6.94 5a2 2 0 1 1-4-.002a2 2 0 0 1 4 .002M7 8.48H3V21h4zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91z"
          />
        </svg>
      </a>
    </div>
  );
}
