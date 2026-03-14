import TopPurpleBar from "@/components/layout/top-purple-bar";
import MainFooter from "@/components/layout/main-footer";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-svh flex-col">
      <TopPurpleBar />
      <div className="flex-1">{children}</div>
      <MainFooter />
    </div>
  );
}
