"use client";

import {
  Clock01Icon,
  DashboardSquare02Icon,
  DeliveryBox01Icon,
  FavouriteIcon,
  Location01Icon,
  LockPasswordIcon,
  Logout02Icon,
  RoadLocation01Icon,
  StarIcon,
  UserIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useAuth } from "@clerk/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "@/assets/images/logo.png";

import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import Image from "next/image";

const dashboardNavItems = [
  {
    title: "Dashboard Home",
    href: "/dashboard",
    icon: DashboardSquare02Icon,
  },
  {
    title: "Orders",
    href: "/dashboard/orders",
    icon: DeliveryBox01Icon,
  },
  {
    title: "Track Order",
    href: "/dashboard/track-order",
    icon: RoadLocation01Icon,
  },
  {
    title: "Wishlist",
    href: "/dashboard/wishlist",
    icon: FavouriteIcon,
  },
  {
    title: "Reviews",
    href: "/dashboard/reviews",
    icon: StarIcon,
  },
  {
    title: "Recently Viewed",
    href: "/dashboard/recently-viewed",
    icon: Clock01Icon,
  },
  {
    title: "Addresses",
    href: "/dashboard/addresses",
    icon: Location01Icon,
  },
  {
    title: "Profile Information",
    href: "/dashboard/profile",
    icon: UserIcon,
  },
  {
    title: "Change Password",
    href: "/dashboard/change-password",
    icon: LockPasswordIcon,
  },
] as const;

function DashboardSidebar() {
  const pathname = usePathname();
  const { isSignedIn, signOut } = useAuth();

  return (
    <Sidebar
      collapsible="offcanvas"
      fixed={false}
      className="h-full rounded-md border-none bg-[#fff] p-4"
    >
      <SidebarHeader className="block bg-[#fff] p-4 xl:hidden">
        <Image src={logo} alt="Farm Court logo" width={177} height={50} />
      </SidebarHeader>
      <SidebarContent className="gap-4 bg-[#fff] p-4 pt-8 xl:p-0">
        <SidebarGroup className="p-0">
          <SidebarMenu className="gap-2">
            {dashboardNavItems.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  asChild
                  isActive={item.href === pathname}
                  tooltip={item.title}
                  className="data-[active=true]:bg-primary hover:bg-primary-100 hover:text-primary h-12 rounded-md p-4 data-[active=true]:text-white"
                >
                  <Link href={item.href}>
                    <HugeiconsIcon icon={item.icon} className="size-5" />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
            <SidebarMenuItem>
              <button
                type="button"
                onClick={() => {
                  if (!isSignedIn) {
                    return;
                  }

                  void signOut({ redirectUrl: "/" });
                }}
                className={cn(
                  "flex h-12 w-full items-center gap-3 rounded-md px-3 transition-colors",
                  isSignedIn
                    ? "text-error hover:bg-error-100 bg-[#FDF2F2]"
                    : "bg-grey-100 text-main-500"
                )}
              >
                <HugeiconsIcon icon={Logout02Icon} className="size-5" />
                <span>Logout</span>
              </button>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider
      defaultOpen
      className="mt-6 mb-12 h-fit min-h-150 max-w-svw gap-6 px-4 md:px-6 lg:px-10"
      style={
        {
          "--sidebar-width": "15rem",
        } as React.CSSProperties
      }
    >
      <DashboardSidebar />

      <SidebarInset className="bg-grey">
        <div className="flex w-full flex-1 flex-col">
          <div className="mb-4 flex items-center gap-3 xl:hidden">
            <SidebarTrigger className="border-grey-200 text-main hover:bg-grey-100 border bg-white" />
            <span className="text-body-1-medium text-main">Account menu</span>
          </div>

          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
