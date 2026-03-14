import { Search01Icon, ShoppingCart02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";

import logo from "@/assets/images/logo.png";
import UserDropdown from "@/components/auth/user-dropdown";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function MainHeaderFullLogo() {
  return (
    <header className="border-grey-200 border-b bg-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center gap-4 px-4 lg:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-6 lg:gap-10">
          <Link href="/" className="shrink-0">
            <Image
              src={logo}
              alt="Farm Court logo"
              width={177}
              height={50}
              priority
              className="h-auto w-34.5 lg:w-43"
            />
          </Link>

          <nav className="hidden md:block">
            <ul className="text-body-2-medium text-main [&_a]:hover:text-primary flex items-center gap-5 [&_a]:transition-colors">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="relative hidden w-full max-w-md lg:block">
          <HugeiconsIcon
            icon={Search01Icon}
            className="text-main-400 pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2"
          />
          <Input
            type="search"
            placeholder="What are you looking for today?"
            aria-label="Search products"
            className="border-grey-200 text-body-2-regular text-main placeholder:text-grey-400 h-11 rounded-xl bg-white pl-11"
          />
        </div>

        <div className="ml-auto flex items-center gap-2">
          <UserDropdown />

          <Button
            variant="ghost"
            size="sm"
            asChild
            className="border-grey-200 text-main hover:bg-grey-100 relative border px-2.5"
          >
            <Link href="/cart" aria-label="Cart">
              <HugeiconsIcon icon={ShoppingCart02Icon} className="size-5" />
              <span className="bg-primary text-caption-regular absolute -top-1 -right-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-md px-1 text-white">
                0
              </span>
            </Link>
          </Button>
        </div>
      </div>

      <div className="border-grey-100 border-t px-4 py-3 lg:hidden">
        <div className="relative mx-auto max-w-7xl">
          <HugeiconsIcon
            icon={Search01Icon}
            className="text-main-400 pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2"
          />
          <Input
            type="search"
            placeholder="What are you looking for today?"
            aria-label="Search products"
            className="border-grey-200 text-body-2-regular text-main placeholder:text-grey-400 h-11 rounded-xl bg-white pl-11"
          />
        </div>
      </div>
    </header>
  );
}
