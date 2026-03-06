import { cn } from '@/lib/utils';

interface Rule {
  label: string;
  test: (password: string) => boolean;
}

const RULES: Rule[] = [
  { label: 'At least 8 characters', test: (p) => p.length >= 8 },
  { label: 'One uppercase letter', test: (p) => /[A-Z]/.test(p) },
  { label: 'One lowercase letter', test: (p) => /[a-z]/.test(p) },
  { label: 'One number or symbol', test: (p) => /[\d\W_]/.test(p) },
];

interface PasswordRulesChecklistProps {
  password: string;
}

export function PasswordRulesChecklist({ password }: PasswordRulesChecklistProps) {
  return (
    <ul className="flex flex-col gap-1.5">
      {RULES.map((rule) => {
        const passed = rule.test(password);
        return (
          <li key={rule.label} className="flex items-center gap-2 text-sm">
            <span
              className={cn(
                'size-4 rounded-full flex items-center justify-center shrink-0 text-xs font-bold',
                passed
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              )}
            >
              {passed ? '✓' : '·'}
            </span>
            <span className={passed ? 'text-foreground' : 'text-muted-foreground'}>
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
