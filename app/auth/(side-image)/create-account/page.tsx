"use client";

import Link from "next/link";
import AuthCard from "@/components/auth/auth-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldLabel,
  FieldError,
  FieldGroup,
} from "@/components/ui/field";
import GoogleAuth from "@/components/auth/google-auth";
import { Controller, useForm } from "react-hook-form";
import {
  CreateAccountFormData,
  createAccountSchema,
} from "@/schema/create-account";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth, useSignUp } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/sonner";
import { useEffect } from "react";

export default function CreateAccountPage() {
  const router = useRouter();
  const { signUp } = useSignUp();
  const { isSignedIn } = useAuth();

  useEffect(() => {
    if (isSignedIn) {
      router.push("/");
    }
  }, [isSignedIn, router]);

  const form = useForm<CreateAccountFormData>({
    resolver: zodResolver(createAccountSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(data: CreateAccountFormData) {
    const res = await signUp.create({ emailAddress: data.email });

    if (res.error) {
      toast.error({
        title: "An error occurred",
        description: res.error.message,
      });
      return;
    }

    await signUp.verifications.sendEmailCode();

    router.push("/auth/create-account/verify-email");
  }

  if (isSignedIn) {
    return null;
  }

  return (
    <AuthCard
      title="Create an account"
      description="Fill your details to create your account"
    >
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
        <FieldGroup>
          <Controller
            name="email"
            control={form.control}
            render={({ fieldState, field }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="email">Email *</FieldLabel>
                <Input
                  {...field}
                  id="email"
                  autoComplete="email"
                  aria-invalid={fieldState.invalid}
                  placeholder="justinoluwasegun@gmail.com"
                  required
                />

                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <div id="clerk-captcha" data-cl-theme="light" />

          <Button
            type="submit"
            className="mt-2 w-full"
            disabled={form.formState.isSubmitting || !form.formState.isValid}
          >
            {form.formState.isSubmitting ? "Continuing…" : "Continue"}
          </Button>
        </FieldGroup>
      </form>

      <div className="my-10 flex items-center gap-4">
        <span className="bg-main-100 h-px flex-1" />
        <span className="text-main-400 text-body-3-regular">
          Or Sign In with
        </span>
        <span className="bg-main-100 h-px flex-1" />
      </div>

      <GoogleAuth />

      <div className="text-body-3-regular *:text-body-3-regular mt-4 flex items-center gap-2">
        Already have an account?
        <Button asChild variant="link">
          <Link href="/auth/login">Sign in</Link>
        </Button>
      </div>
    </AuthCard>
  );
}
