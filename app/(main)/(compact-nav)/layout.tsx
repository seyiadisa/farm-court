import { MainHeaderCompact } from '@/components/layout/main-header-compact';

export default function CompactNavLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <MainHeaderCompact />
      {children}
    </>
  );
}
