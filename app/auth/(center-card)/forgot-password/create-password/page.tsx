"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSignIn } from "@clerk/nextjs";
import AuthCard from "@/components/auth/auth-card";
import PasswordRulesChecklist from "@/components/auth/password-rules-checklist";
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
  CreatePasswordInput,
  createPasswordSchema,
} from "@/schema/reset-password";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "@/components/ui/sonner";

export default function CreatePasswordPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { signIn } = useSignIn();
  const router = useRouter();

  const form = useForm<CreatePasswordInput>({
    resolver: zodResolver(createPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const shouldRedirect =
    !signIn.identifier || signIn.status === "needs_first_factor";

  useEffect(() => {
    if (shouldRedirect) {
      router.push("/auth/forgot-password/verify-email");
    }
  }, [shouldRedirect, router]);

  async function onSubmit(data: CreatePasswordInput) {
    const { error } = await signIn.resetPasswordEmailCode.submitPassword({
      password: data.password,
    });

    if (error) {
      toast.error({
        title: "An error occurred",
        description: error.longMessage || error.message,
      });
      return;
    }

    toast.success({
      title: "Success",
      description: "Your password has been changed successfully",
    });

    if (signIn.status === "complete") {
      await signIn.finalize();
      router.push("/forgot-password/success");
    }
  }

  if (shouldRedirect) {
    return null;
  }

  return (
    <AuthCard
      title="Create new password"
      description="Choose a strong password for your account"
    >
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
        <FieldGroup>
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="password">New password</FieldLabel>
                <Input
                  {...field}
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter new password"
                  showPassword={showPassword}
                  setShowPassword={() => setShowPassword(!showPassword)}
                  required
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
                <PasswordRulesChecklist password={field.value} />
              </Field>
            )}
          />

          <Controller
            name="confirmPassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="confirmPassword">
                  Confirm password
                </FieldLabel>
                <Input
                  {...field}
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Confirm your password"
                  aria-invalid={fieldState.invalid}
                  showPassword={showConfirmPassword}
                  setShowPassword={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  required
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        </FieldGroup>

        <Button
          type="submit"
          className="mt-2 w-full"
          disabled={form.formState.isSubmitting || !form.formState.isValid}
        >
          {form.formState.isSubmitting ? "Saving…" : "Change password"}
        </Button>
      </form>
    </AuthCard>
  );
}
