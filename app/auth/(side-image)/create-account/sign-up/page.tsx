"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSignUp, useUser } from "@clerk/nextjs";
import AuthCard from "@/components/auth/auth-card";
import SignupStep1Form from "./step-1";
import SignupStep2Form from "./step-2";
import {
  SignUpStep1FormData,
  SignUpStep2FormData,
} from "@/schema/create-account";
import { toast } from "@/components/ui/sonner";

export default function SignUpPage() {
  const router = useRouter();
  const { signUp } = useSignUp();
  const { user } = useUser();

  const [step, setStep] = useState<1 | 2>(1);

  const shouldRedirectToVerifyEmail =
    !signUp.emailAddress ||
    signUp.verifications.emailAddress.status === "unverified";

  useEffect(() => {
    if (!shouldRedirectToVerifyEmail) {
      return;
    }

    toast.error({
      title: "Email verification required",
      description: "Please verify your email address before completing sign up",
    });
    router.push("/auth/create-account/verify-email");
  }, [shouldRedirectToVerifyEmail, router]);

  const handleStep1Submit = async (data: SignUpStep1FormData) => {
    const { error } = await signUp.password({
      firstName: data.firstName,
      lastName: data.lastName,
      password: data.password,
    });

    if (error) {
      toast.error({
        title: "An error occured",
        description: error.longMessage || error.message,
      });
      return;
    }

    await signUp.finalize();
    setStep(2);
  };

  const handleStep2Submit = async (data: SignUpStep2FormData) => {
    const userSession = await user?.update({
      unsafeMetadata: {
        ...user.unsafeMetadata,
        gender: data.gender,
        phone: `${data.countryCode}${data.phone}`,
      },
    });

    if (!userSession) {
      toast.error({
        title: "An error occured",
        description: "Failed to update user information",
      });
      return;
    }

    router.push("/auth/create-account/success");
  };

  if (shouldRedirectToVerifyEmail) {
    return null;
  }

  return (
    <AuthCard
      title="Complete your sign up"
      description="Fill in your information"
    >
      {step === 1 ? (
        <SignupStep1Form onSubmit={handleStep1Submit} />
      ) : (
        <SignupStep2Form onSubmit={handleStep2Submit} />
      )}
    </AuthCard>
  );
}
