import { TopPurpleBar } from '@/components/layout/top-purple-bar';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <TopPurpleBar />
      {children}
    </>
  );
}
