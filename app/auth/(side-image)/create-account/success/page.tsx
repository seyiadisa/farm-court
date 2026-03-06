import Link from 'next/link';
import { AuthCard } from '@/components/auth/auth-card';
import { Button } from '@/components/ui/button';

export default function CreateAccountSuccessPage() {
  return (
    <AuthCard title="Account created!" description="Your account is ready to go.">
      <div className="flex flex-col items-center gap-6 py-4">
        <div className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-3xl">
          ✓
        </div>
        <p className="text-center text-sm text-muted-foreground">
          Welcome aboard. You can now start shopping.
        </p>
        <Button asChild className="w-full">
          <Link href="/">Continue shopping</Link>
        </Button>
      </div>
    </AuthCard>
  );
}
