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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLocale } from "next-intl";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface FormSelectProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label?: string;
  description?: string;
  required?: boolean;
  placeholder?: string;
  options: SelectOption[];
  disabled?: boolean;
  labelClass?: string;
  className?: string;
}

export function FormSelect<TFieldValues extends FieldValues>({
  control,
  name,
  labelClass,
  label,
  description,
  required,
  className,
  placeholder = "Select an option",
  options,
  disabled,
}: FormSelectProps<TFieldValues>) {
  const locale = useLocale();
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
          <Select
            onValueChange={field.onChange}
            defaultValue={field.value}
            disabled={disabled}
          >
            <FormControl>
              <SelectTrigger
                className={cn(
                  "w-full dark:text-swipe-gray-100! text-sm h-[44px]! dark:bg-swipe-pink-100",
                  className
                )}
                dir={locale === "ar" ? "rtl" : "ltr"}
              >
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
            </FormControl>
            <SelectContent
              className="w-full"
              dir={locale === "ar" ? "rtl" : "ltr"}
            >
              {options.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
