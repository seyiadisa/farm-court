import { cn } from '@/lib/utils';

interface AuthCardProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export function AuthCard({
  title,
  description,
  children,
  footer,
  className,
}: AuthCardProps) {
  return (
    <div className={cn('flex flex-col gap-6', className)}>
      <div className="flex flex-col gap-1">
        <h1 className="text-h3-bold">{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {children}
      {footer && <div>{footer}</div>}
    </div>
  );
}
