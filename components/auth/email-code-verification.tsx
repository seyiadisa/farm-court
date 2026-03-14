"use client";

import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";

interface EmailCodeVerificationProps {
  code: string;
  email?: string;
  onSubmit: (e: React.SubmitEvent) => Promise<void>;
  onResend: () => Promise<void>;

  setCode: (code: string) => void;
}

export default function EmailCodeVerification({
  code,
  email,
  onSubmit,
  onResend,
  setCode,
}: EmailCodeVerificationProps) {
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-10">
      {email && (
        <p className="">
          Email: <span>{email}</span>
        </p>
      )}

      <InputOTP
        maxLength={6}
        pattern={REGEXP_ONLY_DIGITS}
        value={code}
        onChange={(val) => setCode(val)}
      >
        <InputOTPGroup className="space-x-2 *:size-10 sm:space-x-4 sm:*:size-12 md:*:size-18">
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

      <p className="text-body-3-regular *:text-body-3-regular">
        Didn&apos;t receive a code?{" "}
        <Button variant="link" onClick={onResend}>
          Send again
        </Button>
      </p>
    </form>
  );
}
