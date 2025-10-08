// components/molecules/FormInput/FormInput.tsx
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
import { Input } from "@/components/ui/input";
import { InputProps } from "@/types/form";
import { cn } from "@/lib/utils";

interface FormInputProps<TFieldValues extends FieldValues>
  extends Omit<InputProps, "name"> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label?: string;
  description?: string;
  required?: boolean;
  className?: string;
  labelClass?: string;
}

export function FormInput<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  description,
  required,
  className,
  labelClass,
  ...inputProps
}: FormInputProps<TFieldValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && (
            <FormLabel
              className={cn(
                "dark:text-swipe-gray-100 text-sm font-medium",
                labelClass
              )}
            >
              {label}
              {required && (
                <span className="dark:text-swipe-gray-100 ml-1">*</span>
              )}
            </FormLabel>
          )}
          <FormControl>
            <Input
              {...field}
              {...inputProps}
              className={cn(
                "border-[0.5px] border-solid border-swipe-gray-200  p-[14px] rounded-lg dark:text-swipe-gray-100 dark:placeholder:text-swipe-gray-100 dark:placeholder:text-sm text-sm h-[44px] dark:bg-swipe-pink-100",
                className
              )}
            />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
