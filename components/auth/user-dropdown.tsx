"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "../ui/button";
import {
  ArrowDown01Icon,
  DashboardSquare02Icon,
  DeliveryBox01Icon,
  FavouriteIcon,
  Logout02Icon,
  RoadLocation01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";
import { useAuth, useUser } from "@clerk/nextjs";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { toast } from "../ui/sonner";

export default function UserDropdown() {
  const { isSignedIn, signOut, isLoaded } = useAuth();
  const { user } = useUser();
  const pathname = usePathname();

  if (!isLoaded) {
    return null;
  }

  if (isSignedIn) {
    return (
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant={"outline"}
            size={"sm"}
            className="text-main border-primary-100 flex items-center gap-2"
          >
            <HugeiconsIcon icon={UserIcon} className="size-6" />
            <span className="hidden lg:inline">Hello, {user?.firstName}</span>
            <HugeiconsIcon icon={ArrowDown01Icon} className="size-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent>
          <div className="flex flex-col gap-2 p-2 [&_a]:flex [&_a]:items-center [&_a]:gap-2">
            <ul className="*:hover:bg-grey-100 space-y-2 *:rounded-md *:p-4">
              <li>
                <Link href="/dashboard">
                  <HugeiconsIcon
                    icon={DashboardSquare02Icon}
                    className="size-4.5"
                  />
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="#">
                  <HugeiconsIcon
                    icon={DeliveryBox01Icon}
                    className="size-4.5"
                  />
                  Orders
                </Link>
              </li>
              <li>
                <Link href="#">
                  <HugeiconsIcon
                    icon={RoadLocation01Icon}
                    className="size-4.5"
                  />
                  Track Order
                </Link>
              </li>
              <li>
                <Link href="#">
                  <HugeiconsIcon icon={FavouriteIcon} className="size-4.5" />
                  Wishlist
                </Link>
              </li>
            </ul>

            <button
              onClick={async () => {
                await signOut({
                  redirectUrl: pathname.includes("dashboard") ? "/" : pathname,
                });
                toast.success({
                  title: "Success",
                  description: "Logged out successfully",
                });
              }}
              className="text-error hover:bg-error-100 flex items-center gap-2 rounded-md bg-[#FDF2F2] p-4"
            >
              <HugeiconsIcon icon={Logout02Icon} className="size-4.5" />
              Logout
            </button>
          </div>
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <Button variant={"ghost"} size={"sm"} asChild className="text-main">
      <Link href="/auth/login">
        <HugeiconsIcon icon={UserIcon} className="size-6" />
        <span>Login</span>
      </Link>
    </Button>
  );
}
