import { cn } from "@/lib/utils";
import { Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

interface Rule {
  label: string;
  test: (password: string) => boolean;
}

const RULES: Rule[] = [
  { label: "At least one uppercase letter", test: (p) => /[A-Z]/.test(p) },
  { label: "At least one lowercase letter", test: (p) => /[a-z]/.test(p) },
  { label: "At least one number", test: (p) => /[0-9]/.test(p) },
  {
    label: "At least one character (!@#$%^&)",
    test: (p) => /[!@#$%^&*(),.?":{}|<>]/.test(p),
  },
];

export default function PasswordRulesChecklist({
  password,
}: {
  password: string;
}) {
  return (
    <ul className="flex flex-col gap-1">
      {RULES.map((rule) => {
        const passed = rule.test(password);
        return (
          <li
            key={rule.label}
            className={cn(
              "text-body-3-regular flex items-center gap-2",
              passed ? "text-success" : "text-grey-600"
            )}
          >
            <HugeiconsIcon icon={Tick02Icon} className="size-4" />
            {rule.label}
          </li>
        );
      })}
    </ul>
  );
}
