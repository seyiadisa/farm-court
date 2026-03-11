export default function CenterCardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-primary-200 flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="bg-base-white w-full max-w-md rounded-2xl p-8 shadow-lg">
        {children}
      </div>
    </div>
  );
}
