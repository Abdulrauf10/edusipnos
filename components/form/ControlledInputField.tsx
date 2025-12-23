import * as React from 'react';
import {
  Control,
  Controller,
  FieldPath,
  FieldValues,
  PathValue,
} from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface ControlledInputFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label?: string;
  placeholder?: string;
  component?: 'input' | 'textarea';
  type?: 'text' | 'number' | 'password' | 'email';
  disabled?: boolean;
  className?: string;
  fieldClassName?: string;
  transform?: (value: string) => PathValue<TFieldValues, TName>;
}

export function ControlledInputField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  placeholder,
  component = 'input',
  type = 'text',
  disabled,
  className,
  fieldClassName,
  transform,
}: ControlledInputFieldProps<TFieldValues, TName>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const hasError = !!fieldState.error;

        const FieldComponent = component === 'textarea' ? Textarea : Input;

        return (
          <div className={cn('space-y-1.5', className)}>
            {label && (
              <Label
                htmlFor={name}
                className={hasError ? 'text-destructive' : undefined}
              >
                {label}
              </Label>
            )}

            <FieldComponent
              id={name}
              placeholder={placeholder}
              disabled={disabled}
              aria-invalid={hasError}
              type={component === 'input' ? type : undefined}
              className={cn(
                hasError && 'border-destructive focus-visible:ring-destructive',
                fieldClassName,
              )}
              {...field}
              value={field.value ?? ''}
              onChange={(
                e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
              ) => {
                const rawValue = e.target.value;

                const finalValue = transform
                  ? transform(rawValue)
                  : type === 'number'
                  ? rawValue === ''
                    ? ('' as PathValue<TFieldValues, TName>)
                    : (Number(rawValue) as PathValue<TFieldValues, TName>)
                  : (rawValue as PathValue<TFieldValues, TName>);

                field.onChange(finalValue);
              }}
            />

            {hasError && (
              <p className="text-sm text-destructive">
                {fieldState.error?.message}
              </p>
            )}
          </div>
        );
      }}
    />
  );
}
