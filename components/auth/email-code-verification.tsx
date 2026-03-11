'use client';

import { Button } from '@/components/ui/button';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '../ui/input-otp';
import { REGEXP_ONLY_DIGITS } from 'input-otp';

interface EmailCodeVerificationProps {
  code: string;
  email?: string;
  onSubmit: (e: React.SubmitEvent) => Promise<void>;
  onResend: () => Promise<void>;

  setCode: (code: string) => void;
}

export function EmailCodeVerification({
  code,
  email,
  onSubmit,
  onResend,
  setCode,
}: EmailCodeVerificationProps) {
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      {email && (
        <p className="">
          Email: <span className="text-foreground font-medium">{email}</span>
        </p>
      )}

      <InputOTP
        maxLength={6}
        pattern={REGEXP_ONLY_DIGITS}
        value={code}
        onChange={(val) => setCode(val)}
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>

      <Button type="submit" className="w-full" disabled={code.length !== 6}>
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
