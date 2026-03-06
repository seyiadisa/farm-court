'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSignUp } from '@clerk/nextjs';
import { AuthCard } from '@/components/auth/auth-card';
import { EmailCodeVerification } from '@/components/auth/email-code-verification';

export default function CreateAccountVerifyEmailPage() {
  const [otp, setOtp] = useState('');

  async function handleSubmit(code: string) {}

  async function handleResend() {}

  return (
    <AuthCard
      title="Verify your email address"
      description="Enter the 6-digit code sent to your email address"
    >
      <EmailCodeVerification
        email=""
        onResend={handleResend}
        onSubmit={handleSubmit}
      />
    </AuthCard>
  );
}
