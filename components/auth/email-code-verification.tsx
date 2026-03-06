'use client';

import { Button } from '@/components/ui/button';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '../ui/input-otp';
import { REGEXP_ONLY_DIGITS } from 'input-otp';

interface EmailCodeVerificationProps {
  email?: string;
  onSubmit: (code: string) => Promise<void>;
  onResend: () => Promise<void>;
}

export function EmailCodeVerification({
  email,
  onSubmit,
  onResend,
}: EmailCodeVerificationProps) {
  return (
    <form className="flex flex-col gap-6">
      {email && (
        <p className="">
          Email: <span className="text-foreground font-medium">{email}</span>
        </p>
      )}

      <InputOTP maxLength={6} pattern={REGEXP_ONLY_DIGITS}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>

      <Button type="submit" className="w-full">
        Verify
      </Button>

      <p className="">
        Didn&apos;t receive a code?{' '}
        <button
          type="button"
          onClick={onResend}
          className="text-primary underline-offset-4 hover:underline disabled:opacity-50"
        >
          Resend
        </button>
      </p>
    </form>
  );
}
