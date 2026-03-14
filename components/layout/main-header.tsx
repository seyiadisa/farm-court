import {
  FavouriteIcon,
  Search01Icon,
  ShoppingCart02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

import { Input } from "@/components/ui/input";
import { Button } from "../ui/button";
import UserDropdown from "../auth/user-dropdown";

export default function MainHeader({
  children,
  showWishlist,
  showSpecialOffers,
}: {
  children: React.ReactNode;
  showWishlist: boolean;
  showSpecialOffers: boolean;
}) {
  return (
    <header className="bg-[#fff]">
      <div className="mx-auto px-4 py-5 lg:px-10">
        <div className="flex flex-row justify-between gap-5 lg:items-center lg:gap-2">
          <div className="flex flex-row items-center gap-8 lg:flex-none lg:gap-10">
            {children}

            <nav className="text-body-2-medium hidden text-black md:block">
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
                {showSpecialOffers && (
                  <li>
                    <Link
                      href="/special-offers"
                      className="hover:text-primary transition-colors"
                    >
                      Special Offers
                    </Link>
                  </li>
                )}
              </ul>
            </nav>
          </div>

          <div className="hidden lg:block">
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

            {showWishlist && (
              <Button
                variant="ghost"
                size={"sm"}
                asChild
                className="*:text-main"
              >
                <Link href="/wishlist" aria-label="Wishlist">
                  <HugeiconsIcon icon={FavouriteIcon} className="size-6" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
