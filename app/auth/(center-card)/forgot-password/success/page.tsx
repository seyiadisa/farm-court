import Link from 'next/link';
import { AuthCard } from '@/components/auth/auth-card';
import { Button } from '@/components/ui/button';

export default function ForgotPasswordSuccessPage() {
  return (
    <AuthCard title="Password reset!" description="Your password has been updated successfully.">
      <div className="flex flex-col items-center gap-6 py-4">
        <div className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-3xl">
          ✓
        </div>
        <p className="text-center text-sm text-muted-foreground">
          You can now sign in with your new password.
        </p>
        <Button asChild className="w-full">
          <Link href="/auth/login">Log in</Link>
        </Button>
      </div>
    </AuthCard>
  );
}
