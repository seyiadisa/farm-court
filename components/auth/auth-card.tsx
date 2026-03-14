import { cn } from "@/lib/utils";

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
      <div className="mb-8 flex flex-col gap-2">
        <h1 className="text-h3-bold">{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {children}
    </div>
  );
}
