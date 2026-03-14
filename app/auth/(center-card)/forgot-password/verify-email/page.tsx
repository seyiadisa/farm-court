"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSignIn } from "@clerk/nextjs";
import AuthCard from "@/components/auth/auth-card";
import EmailCodeVerification from "@/components/auth/email-code-verification";
import { toast } from "@/components/ui/sonner";

export default function ForgotPasswordVerifyEmailPage() {
  const router = useRouter();
  const { signIn } = useSignIn();

  const [otp, setOtp] = useState("");

  const redirectToForgotPassword =
    !signIn.identifier || signIn.status !== "needs_first_factor";

  useEffect(() => {
    if (redirectToForgotPassword) {
      router.push("/auth/forgot-password");
    }
  }, [redirectToForgotPassword, router]);

  async function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();

    if (otp.length !== 6) {
      toast.error({
        title: "Invalid OTP",
        description: "Please enter the 6-digit code sent to your email",
      });
      return;
    }

    const { error } = await signIn.resetPasswordEmailCode.verifyCode({
      code: otp,
    });

    if (error) {
      toast.error({
        title: "An error occured",
        description: error.longMessage || error.message,
      });
      return;
    }

    router.push("/auth/forgot-password/create-password");
  }

  async function handleResend() {
    toast.success({
      title: "Code Resent",
      description: "Verification code resent to your email",
    });
  }

  if (redirectToForgotPassword) {
    return null;
  }

  return (
    <AuthCard
      title="Forgot password"
      description="Enter the 6 digit code sent to your email address."
    >
      <EmailCodeVerification
        email={signIn.identifier as string}
        onSubmit={handleSubmit}
        onResend={handleResend}
        code={otp}
        setCode={setOtp}
      />
    </AuthCard>
  );
}
