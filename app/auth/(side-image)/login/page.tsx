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
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { type LoginFormData, loginSchema } from "@/schema/login";
import { Checkbox } from "@/components/ui/checkbox";
import GoogleAuth from "@/components/auth/google-auth";
import { useAuth, useSignIn } from "@clerk/nextjs";
import { toast } from "@/components/ui/sonner";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function LoginPage() {
  const { signIn, fetchStatus } = useSignIn();
  const { isSignedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isSignedIn) {
      router.push("/");
    }
  }, [isSignedIn, router]);

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: LoginFormData) {
    const { error } = await signIn.password({
      emailAddress: data.email,
      password: data.password,
    });

    if (error) {
      toast.error({
        title: "An error occurred",
        description: error.longMessage || error.message,
      });
      return;
    }

    if (signIn.status === "complete") {
      signIn.finalize({
        navigate: ({ decorateUrl }) => {
          const url = decorateUrl("/");

          if (url.startsWith("http")) {
            window.location.href = url;
          } else {
            router.push(url);
          }
        },
      });
    } else {
      toast.error({
        title: "An error occurred",
        description: "Unable to sign in. Please try again.",
      });
    }
  }

  if (isSignedIn) {
    return null;
  }

  return (
    <AuthCard
      title="Sign In"
      description="Please fill your details to access your account"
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
                  autoComplete="email"
                  placeholder="justinoluwasegun@gmail.com"
                  aria-invalid={fieldState.invalid}
                  required
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <div>
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <Input
                    {...field}
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="Enter Password"
                    aria-invalid={fieldState.invalid}
                    required
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <div className="mt-2 flex items-center justify-between">
              <Controller
                name="remember"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="remember"
                      className="text-body-2-medium inline-flex items-center gap-2"
                    >
                      <Checkbox
                        {...field}
                        id="remember"
                        aria-invalid={fieldState.invalid}
                        checked={!!field.value}
                        onCheckedChange={(checked) => field.onChange(checked)}
                      />
                      Remember me
                    </FieldLabel>
                  </Field>
                )}
              />
              <Button variant="link" asChild>
                <Link
                  href="/auth/forgot-password"
                  className="text-body-3-regular"
                >
                  Forgot Password?
                </Link>
              </Button>
            </div>
          </div>

          <Button
            type="submit"
            className="mt-2 w-full"
            disabled={
              form.formState.isSubmitting ||
              !form.formState.isValid ||
              fetchStatus === "fetching"
            }
          >
            {form.formState.isSubmitting || fetchStatus === "fetching"
              ? "Signing in…"
              : "Sign in"}
          </Button>
        </FieldGroup>
      </form>

      <div className="my-8 flex items-center gap-4">
        <span className="bg-main-100 h-px flex-1" />
        <span className="text-main-400 text-body-3-regular">
          Or Sign In with
        </span>
        <span className="bg-main-100 h-px flex-1" />
      </div>

      <GoogleAuth />

      <div className="text-body-3-regular *:text-body-3-regular">
        Don&apos;t have an account?{" "}
        <Button variant="link" asChild>
          <Link href="/auth/create-account">Create account</Link>
        </Button>
      </div>
    </AuthCard>
  );
}
