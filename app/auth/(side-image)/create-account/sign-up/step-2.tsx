'use client';

import { Button } from '@/components/ui/button';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  countryCodes,
  SignUpStep2FormData,
  signUpStep2Schema,
} from '@/schema/create-account';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

export default function SignupStep2Form({
  onSubmit,
}: {
  onSubmit: (data: SignUpStep2FormData) => void;
}) {
  const form = useForm<SignUpStep2FormData>({
    resolver: zodResolver(signUpStep2Schema),
    defaultValues: {
      phone: '',
      countryCode: '+234',
    },
  });

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
        <Controller
          name="gender"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="gender">Gender</FieldLabel>
              <Select
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger aria-invalid={fieldState.invalid}>
                  <SelectValue placeholder="Select Gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="prefer not to say">
                    Prefer not to say
                  </SelectItem>
                </SelectContent>
              </Select>
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="phone"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="phone">Phone Number</FieldLabel>
              <div className="relative">
                <Controller
                  name="countryCode"
                  control={form.control}
                  render={({
                    field: countryCode,
                    fieldState: countryCodeState,
                  }) => (
                    <Select
                      value={countryCode.value}
                      onValueChange={countryCode.onChange}
                    >
                      <SelectTrigger
                        className="absolute w-24"
                        aria-invalid={countryCodeState.invalid}
                      >
                        <SelectValue className="w-24" />
                      </SelectTrigger>
                      <SelectContent>
                        {countryCodes.map((code) => (
                          <SelectItem key={code.value} value={code.value}>
                            ({code.value})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                <Input
                  {...field}
                  type="tel"
                  placeholder="Enter Phone Number"
                  className="pl-28"
                  aria-invalid={fieldState.invalid}
                />
              </div>
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Button
          type="submit"
          disabled={form.formState.isSubmitting || !form.formState.isValid}
          className="mt-4 w-full"
        >
          Continue
        </Button>
      </FieldGroup>
    </form>
  );
}
