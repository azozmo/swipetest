import React from "react";
import { Control, FieldPath, FieldValues } from "react-hook-form";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { OtpInput } from "@/components/atoms";

interface FormOtpInputProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label?: string;
  description?: string;
  required?: boolean;
  length?: number;
  disabled?: boolean;
  separatorIndex?: number;
}

export function FormOtpInput<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  description,
  required,
  length = 6,
  disabled,
  separatorIndex = 3,
}: FormOtpInputProps<TFieldValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && (
            <FormLabel>
              {label}
              {required && <span className="ml-1">*</span>}
            </FormLabel>
          )}
          <FormControl>
            <OtpInput
              value={field.value || ""}
              onChange={field.onChange}
              length={length}
              disabled={disabled}
              separatorIndex={separatorIndex}
            />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
