import { cn } from "@/shared/lib/utils";

type RadioOption = {
  label: string;
  value: string;
};

type RadioGroupProps = {
  name: string;
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
};

export const RadioGroup = ({ name, options, value, onChange, className }: RadioGroupProps) => {
  return (
    <div className={cn("grid gap-2", className)} role="radiogroup" aria-label={name}>
      {options.map((option) => (
        <label
          key={option.value}
          className="focus-ring flex cursor-pointer items-center gap-2 rounded-md border border-border bg-card p-3 text-sm"
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange?.(option.value)}
            className="accent-primary"
          />
          <span>{option.label}</span>
        </label>
      ))}
    </div>
  );
};