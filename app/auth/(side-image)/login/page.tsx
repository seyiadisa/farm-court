'use client';

import Link from 'next/link';
import { AuthCard } from '@/components/auth/auth-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field, FieldLabel, FieldError } from '@/components/ui/field';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { type LoginFormData, loginSchema } from '@/schema/login';
import { Checkbox } from '@/components/ui/checkbox';
import GoogleAuth from '@/components/auth/google-auth';

export default function LoginPage() {
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  async function onSubmit(data: LoginFormData) {}

  return (
    <AuthCard
      title="Sign In"
      description="Please fill your details to access your account"
      footer={
        <>
          Don&apos;t have an account?{' '}
          <Link
            href="/auth/create-account"
            className="text-primary underline-offset-4 hover:underline"
          >
            Create account
          </Link>
        </>
      }
    >
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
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
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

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
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <div className="flex items-center justify-between">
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
                    checked={!!field.value}
                    onCheckedChange={(checked) => field.onChange(checked)}
                  />
                  Remember me
                </FieldLabel>
              </Field>
            )}
          />

          <Link
            href="/auth/forgot-password"
            className="text-primary text-nowrap hover:underline"
          >
            Forgot Password?
          </Link>
        </div>
        <Button
          type="submit"
          className="mt-2 w-full"
          disabled={form.formState.isSubmitting || !form.formState.isValid}
        >
          {form.formState.isSubmitting ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>

      <div className="my-4 flex items-center gap-4">
        <span className="bg-main-100 h-px flex-1" />
        <span className="text-main-400 text-body-3-regular">
          Or Sign In with
        </span>
        <span className="bg-main-100 h-px flex-1" />
      </div>

      <GoogleAuth />
    </AuthCard>
  );
}
