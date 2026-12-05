import { NumberInput } from "@/components/ui/number-input";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";

type NumberFieldProps = {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  error?: string;
  onBlur: () => void;
  onChange: (value: number) => void;
};

export function NumberField({
  id,
  label,
  value,
  min,
  max,
  error,
  onBlur,
  onChange,
}: NumberFieldProps) {
  const invalid = Boolean(error);

  return (
    <Field data-invalid={invalid ? true : undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <NumberInput
        id={id}
        min={min}
        max={max}
        step={1}
        value={Number.isFinite(value) ? value : null}
        onBlur={onBlur}
        onValueChange={onChange}
        aria-invalid={invalid ? true : undefined}
      />
      {error ? <FieldError>{error}</FieldError> : null}
    </Field>
  );
}
