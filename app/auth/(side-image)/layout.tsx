import { AuthSideImage } from '@/components/layout/auth-side-image';

export default function SideImageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Image panel — hidden on small screens, top banner on md */}
      <div className="hidden lg:block">
        <AuthSideImage overlayClassName="bg-primary/20" />
      </div>

      {/* Form panel */}
      <div className="flex flex-col items-center justify-center px-6 py-12 lg:px-16">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}
