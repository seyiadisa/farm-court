import { AuthSideImage } from '@/components/layout/auth-side-image';

export default function SideImageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen xl:grid-cols-2">
      <div className="hidden xl:block">
        <AuthSideImage />
      </div>

      <div className="flex flex-col items-center justify-center px-6 py-12 lg:px-12 xl:items-start">
        <div className="w-full max-w-lg">{children}</div>
      </div>
    </div>
  );
}
