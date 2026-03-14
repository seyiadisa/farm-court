export default function CenterCardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-primary-200 flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="min-h-140 w-full max-w-2xl rounded-2xl bg-white p-8 pt-20 shadow-md">
        {children}
      </div>
    </div>
  );
}
