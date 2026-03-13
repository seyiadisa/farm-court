"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSignUp } from "@clerk/nextjs";
import { AuthCard } from "@/components/auth/auth-card";
import { EmailCodeVerification } from "@/components/auth/email-code-verification";
import { toast } from "@/components/ui/sonner";

export default function CreateAccountVerifyEmailPage() {
  const router = useRouter();
  const { signUp } = useSignUp();

  const [otp, setOtp] = useState("");

  async function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();

    if (otp.length !== 6) {
      toast.error({
        title: "Invalid OTP",
        description: "Please enter the 6-digit code sent to your email",
      });
      return;
    }

    const res = await signUp.verifications.verifyEmailCode({ code: otp });

    if (res.error) {
      toast.error({
        title: "An error occured",
        description: res.error.message,
      });
      return;
    }

    router.push("/auth/create-account/sign-up");
  }

  async function handleResend() {
    toast.success({
      title: "Code Resent",
      description: "Verification code resent to your email",
    });
  }

  return (
    <AuthCard
      title="Verify your email address"
      description="Enter the 6-digit code sent to your email address"
    >
      <EmailCodeVerification
        email={signUp.emailAddress || ""}
        onResend={handleResend}
        onSubmit={handleSubmit}
        code={otp}
        setCode={setOtp}
      />
    </AuthCard>
  );
}
