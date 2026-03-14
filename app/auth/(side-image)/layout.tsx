import AuthSideImage from "@/components/layout/auth-side-image";
import Image from "next/image";

import logo from "@/assets/images/compact-logo.png";

export default function SideImageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen min-h-screen overflow-hidden *:p-8 xl:grid xl:grid-cols-2">
      <div className="hidden max-h-screen overflow-hidden xl:block">
        <AuthSideImage />
      </div>

      <div className="flex h-full flex-col items-center justify-center overflow-auto px-4 lg:px-12 xl:my-4 xl:items-start xl:justify-start">
        <Image
          src={logo}
          alt="Farm Court logo"
          width={64}
          height={64}
          className="mb-10"
        />
        <div className="w-full max-w-lg">{children}</div>
      </div>
    </div>
  );
}
