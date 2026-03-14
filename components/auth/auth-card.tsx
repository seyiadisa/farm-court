import { cn } from "@/lib/utils";
import Image from "next/image";

import logo from "@/assets/images/compact-logo.png";

interface AuthCardProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export default function AuthCard({
  title,
  description,
  children,
  className,
}: AuthCardProps) {
  return (
    <div className={cn("flex flex-col justify-start", className)}>
      <Image src={logo} alt="Farm Court logo" width={64} height={64} />
      <div className="mt-10 mb-8 flex flex-col gap-2">
        <h1 className="text-h3-bold">{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {children}
    </div>
  );
}
