"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSignIn } from "@clerk/nextjs";
import AuthCard from "@/components/auth/auth-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldLabel,
  FieldError,
  FieldGroup,
} from "@/components/ui/field";
import { Controller, useForm } from "react-hook-form";
import {
  ResetPasswordInput,
  resetPasswordSchema,
} from "@/schema/reset-password";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "@/components/ui/sonner";

export default function ForgotPasswordPage() {
  const { signIn } = useSignIn();
  const router = useRouter();

  const form = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(data: ResetPasswordInput) {
    const { error: createError } = await signIn.create({
      identifier: data.email,
    });

    if (createError) {
      toast.error({
        title: "An error occurred",
        description: createError.longMessage || createError.message,
      });
      return;
    }

    const { error: sendError } = await signIn.resetPasswordEmailCode.sendCode();

    if (sendError) {
      toast.error({
        title: "An error occurred",
        description: sendError.longMessage || sendError.message,
      });
      return;
    }

    toast.success({
      title: "Success",
      description: "Password reset code sent to your email",
    });
    router.push("/auth/forgot-password/verify-email");
  }

  return (
    <AuthCard
      title="Forgot password?"
      description="Lost your password? Please enter your email address. You will receive a code to create a new password via email."
    >
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
        <FieldGroup>
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  {...field}
                  id="email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={fieldState.invalid}
                  placeholder="justinoluwasegun@gmail.com"
                  required
                />

                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Button
            type="submit"
            className="mt-4 w-full"
            disabled={form.formState.isSubmitting || !form.formState.isValid}
          >
            {form.formState.isSubmitting ? "Sending…" : "Send code"}
          </Button>
        </FieldGroup>

        <Button
          variant="link"
          asChild
          className="text-body-3-medium text-secondary-2! self-start"
        >
          <Link href="/auth/login">Return to Login</Link>
        </Button>
      </form>
    </AuthCard>
  );
}
