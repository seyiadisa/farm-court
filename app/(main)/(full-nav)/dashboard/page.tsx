import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function DashboardPanel({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className={cn(
        "border-grey-200 overflow-hidden rounded-2xl border bg-white",
        className
      )}
    >
      <header className="border-grey-200 border-b px-5 py-4">
        <h2 className="text-body-2-medium text-main">{title}</h2>
      </header>
      <div className="p-5">{children}</div>
    </section>
  );
}

export default function DashboardPage() {
  return (
    <section className="border-grey-200 rounded-[28px] border bg-white p-4 shadow-[0_22px_64px_rgba(101,31,120,0.06)] md:p-6">
      <div className="border-grey-200 border-b pb-4">
        <h1 className="text-h5-semibold text-main">My Dashboard</h1>
      </div>

      <div className="mt-5 grid gap-4 xl:grid-cols-2">
        <DashboardPanel title="Loyalty Points" className="min-h-56">
          <p className="text-caption-regular text-grey-500 tracking-[0.12em] uppercase">
            Available loyalty points
          </p>
          <p className="text-h2 text-main mt-3">0</p>
          <p className="text-body-1-medium text-main mt-1">£ 0</p>
          <p className="text-body-3-regular text-grey-600 mt-6 max-w-xs">
            You have earned a total of 0 (£ 0) points.
          </p>
        </DashboardPanel>

        <DashboardPanel title="Recent Orders" className="min-h-56">
          <div className="flex min-h-40 flex-col items-center justify-center text-center">
            <p className="text-body-2-regular text-grey-700">
              You don&apos;t have any order in progress
            </p>
            <Button size="sm" className="mt-5 min-w-28 px-6">
              Shop now
            </Button>
          </div>
        </DashboardPanel>

        <DashboardPanel title="Coupons" className="min-h-56">
          <div className="flex min-h-40 items-center justify-center text-center">
            <p className="text-body-2-regular text-grey-700">
              You don&apos;t have any available coupon.
            </p>
          </div>
        </DashboardPanel>

        <DashboardPanel title="Account Information" className="min-h-56">
          <div className="text-body-2-regular text-main space-y-3">
            <p className="text-body-1-medium text-main">John Doe</p>
            <p className="text-grey-700">johndoe@email.com</p>
            <p className="text-grey-700 max-w-sm">
              4517 Washington Ave. Manchester, Kentucky 39495
            </p>
          </div>
        </DashboardPanel>
      </div>
    </section>
  );
}
