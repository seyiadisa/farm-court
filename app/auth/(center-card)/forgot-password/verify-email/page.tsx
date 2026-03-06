'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSignIn } from '@clerk/nextjs';
import { AuthCard } from '@/components/auth/auth-card';
import { EmailCodeVerification } from '@/components/auth/email-code-verification';

export default function ForgotPasswordVerifyEmailPage() {
  const router = useRouter();
  const { signIn, isLoaded } = useSignIn();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setEmail(sessionStorage.getItem('reset_email') ?? '');
  }, []);

  async function handleSubmit(code: string) {
    if (!isLoaded) return;
    setError('');
    try {
      const result = await signIn.attemptFirstFactor({
        strategy: 'reset_password_email_code',
        code,
      });
      if (result.status === 'needs_new_password') {
        router.push('/auth/forgot-password/create-password');
      }
    } catch (err: unknown) {
      const clerkError = err as { errors?: { message: string }[] };
      setError(clerkError.errors?.[0]?.message ?? 'Invalid code. Please try again.');
    }
  }

  async function handleResend() {
    if (!isLoaded) return;
    setError('');
    try {
      await signIn.create({
        strategy: 'reset_password_email_code',
        identifier: email,
      });
    } catch (err: unknown) {
      const clerkError = err as { errors?: { message: string }[] };
      setError(clerkError.errors?.[0]?.message ?? 'Failed to resend code.');
    }
  }

  return (
    <AuthCard
      title="Check your email"
      description="Enter the 6-digit code we sent to your email"
    >
      <EmailCodeVerification
        email={email}
        onSubmit={handleSubmit}
        onResend={handleResend}
        error={error}
      />
    </AuthCard>
  );
}
