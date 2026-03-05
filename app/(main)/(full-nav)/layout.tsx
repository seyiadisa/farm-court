import { MainHeaderFullLogo } from '@/components/layout/main-header-full-logo';

export default function FullNavLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <MainHeaderFullLogo />
      {children}
    </>
  );
}
