import {
  FavouriteIcon,
  Search01Icon,
  ShoppingCart02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";

import logo from "@/assets/images/compact-logo.png";
import { Input } from "@/components/ui/input";
import { Button } from "../ui/button";
import UserDropdown from "../auth/user-dropdown";

export default function MainHeaderCompact() {
  return (
    <header className="bg-[#fff]">
      <div className="mx-auto px-10 py-5">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-2">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8 lg:flex-none lg:gap-10">
            <Link href="/" className="shrink-0">
              <Image
                src={logo}
                alt="Farm Court logo"
                width={44}
                height={48}
                priority
              />
            </Link>

            <nav className="text-body-2-medium text-black">
              <ul className="*:not-last:after:bg-primary-100 flex items-center gap-6 *:flex *:items-center *:gap-6 *:not-last:after:inline-block *:not-last:after:h-4 *:not-last:after:w-px *:not-last:after:content-['']">
                <li>
                  <Link
                    href="/"
                    className="hover:text-primary transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="hover:text-primary transition-colors"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/special-offers"
                    className="hover:text-primary transition-colors"
                  >
                    Special Offers
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          <div>
            <div className="relative">
              <HugeiconsIcon
                icon={Search01Icon}
                className="text-main-500 pointer-events-none absolute top-1/2 left-4 z-10 size-6 -translate-y-1/2"
              />
              <Input
                type="text"
                placeholder="What are you looking for today?"
                aria-label="Search products"
                className="mx-auto pr-4 pl-12 lg:min-w-md"
              />
            </div>
          </div>

          <div className="flex items-center gap-1 lg:justify-end">
            <UserDropdown />

            <Button variant="ghost" size={"sm"} asChild className="*:text-main">
              <Link href="/cart" aria-label="Cart">
                <HugeiconsIcon icon={ShoppingCart02Icon} className="size-6" />
                <span className="bg-primary text-body-3-medium min-size-5 ml-2 rounded-md px-1 text-white!">
                  0
                </span>
              </Link>
            </Button>

            <Button variant="ghost" size={"sm"} asChild className="*:text-main">
              <Link href="/wishlist" aria-label="Wishlist">
                <HugeiconsIcon icon={FavouriteIcon} className="size-6" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
