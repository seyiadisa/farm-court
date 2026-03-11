import { cn } from '@/lib/utils';

interface Rule {
  label: string;
  test: (password: string) => boolean;
}

const RULES: Rule[] = [
  { label: 'At least one uppercase letter', test: (p) => /[A-Z]/.test(p) },
  { label: 'At least one lowercase letter', test: (p) => /[a-z]/.test(p) },
  { label: 'At least one number', test: (p) => /[0-9]/.test(p) },
  {
    label: 'At least one character (!@#$%^&)',
    test: (p) => /[!@#$%^&*(),.?":{}|<>]/.test(p),
  },
];

interface PasswordRulesChecklistProps {
  password: string;
}

export function PasswordRulesChecklist({
  password,
}: PasswordRulesChecklistProps) {
  return (
    <ul className="flex flex-col gap-1.5">
      {RULES.map((rule) => {
        const passed = rule.test(password);
        return (
          <li
            key={rule.label}
            className="text-body-3-regular flex items-center gap-2"
          >
            <span
              className={cn(
                'flex size-4 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                passed
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              )}
            >
              {passed ? '✓' : '·'}
            </span>
            <span
              className={passed ? 'text-foreground' : 'text-muted-foreground'}
            >
              {rule.label}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export function allRulesPassed(password: string): boolean {
  return RULES.every((rule) => rule.test(password));
}
