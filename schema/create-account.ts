import z from 'zod';

export const countryCodes = [
  { value: '+234', label: 'NG' },
  { value: '+1', label: 'US' },
  { value: '+44', label: 'UK' },
  { value: '+91', label: 'IN' },
];

export const createAccountSchema = z.object({
  email: z.email('Please enter a valid email address'),
});

export type CreateAccountFormData = z.infer<typeof createAccountSchema>;

export const signUpStep1Schema = z
  .object({
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters long')
      .refine(
        (val) => /[A-Z]/.test(val),
        'Password must contain at least one uppercase letter'
      )
      .refine(
        (val) => /[a-z]/.test(val),
        'Password must contain at least one lowercase letter'
      )
      .refine(
        (val) => /[0-9]/.test(val),
        'Password must contain at least one number'
      )
      .refine(
        (val) => /[!@#$%^&*(),.?":{}|<>]/.test(val),
        'Password must contain at least one special character'
      ),
    confirmPassword: z
      .string()
      .min(8, 'Confirm password must be at least 8 characters long'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  });

export type SignUpStep1FormData = z.infer<typeof signUpStep1Schema>;

export const signUpStep2Schema = z.object({
  gender: z.enum(['male', 'female', 'prefer not to say']),
  countryCode: z.enum(countryCodes.map((code) => code.value)),
  phone: z
    .string()
    .regex(/^\+?[1-9]\d{1,14}$/, 'Please enter a valid phone number'),
});

export type SignUpStep2FormData = z.infer<typeof signUpStep2Schema>;
