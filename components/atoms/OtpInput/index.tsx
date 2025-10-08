"use client";

import React, { useRef, KeyboardEvent, ClipboardEvent } from "react";
import { cn } from "@/lib/utils";
import { Separator } from "../Separator";
import { useLocale } from "next-intl";

interface OtpInputProps {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  disabled?: boolean;
  className?: string;
  separatorIndex?: number; // Index after which to show separator (e.g., 3 for after 3rd input)
}

export const OtpInput = React.forwardRef<HTMLDivElement, OtpInputProps>(
  (
    {
      value = "",
      onChange,
      length = 6,
      disabled = false,
      className,
      separatorIndex = 3,
    },
    ref
  ) => {
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
    const locale = useLocale();
    // Ensure value is always a string and pad with empty strings
    const values = (value || "").split("").slice(0, length);
    while (values.length < length) {
      values.push("");
    }

    const focusInput = (index: number) => {
      const input = inputRefs.current[index];
      if (input) {
        input.focus();
        input.select();
      }
    };

    const handleChange = (index: number, inputValue: string) => {
      // Only allow single digit/character
      const newValue = inputValue.slice(-1);

      if (!/^[0-9]$/.test(newValue) && newValue !== "") {
        return; // Only allow numbers
      }

      const newValues = [...values];
      newValues[index] = newValue;
      const newOtp = newValues.join("");
      onChange(newOtp);

      // Auto-focus next input
      if (newValue && index < length - 1) {
        focusInput(index + 1);
      }
    };

    const handleKeyDown = (
      index: number,
      e: KeyboardEvent<HTMLInputElement>
    ) => {
      if (e.key === "Backspace") {
        if (!values[index] && index > 0) {
          // If current input is empty, focus previous and clear it
          focusInput(index - 1);
        } else {
          // Clear current input
          const newValues = [...values];
          newValues[index] = "";
          onChange(newValues.join(""));
        }
      } else if (e.key === "ArrowLeft" && index > 0) {
        focusInput(index - 1);
      } else if (e.key === "ArrowRight" && index < length - 1) {
        focusInput(index + 1);
      }
    };

    const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pastedData = e.clipboardData.getData("text/plain");
      const pastedValues = pastedData
        .replace(/\D/g, "")
        .slice(0, length)
        .split("");

      const newValues = [...values];
      pastedValues.forEach((val, idx) => {
        if (idx < length) {
          newValues[idx] = val;
        }
      });

      onChange(newValues.join(""));

      // Focus the next empty input or the last input
      const nextEmptyIndex = newValues.findIndex((v) => !v);
      focusInput(nextEmptyIndex !== -1 ? nextEmptyIndex : length - 1);
    };

    return (
      <div
        ref={ref}
        className={cn("flex items-center justify-center", className)}
      >
        {values.map((digit, index) => {
          const isRTL = locale === "ar";
          const isFirst = index === 0;
          const isLast = index === length - 1;

          const roundedClass = isRTL
            ? isFirst
              ? "rounded-r-lg"
              : isLast
              ? "rounded-l-lg"
              : ""
            : isFirst
            ? "rounded-l-lg"
            : isLast
            ? "rounded-r-lg"
            : "";
          return (
            <React.Fragment key={index}>
              <input
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                disabled={disabled}
                className={cn(
                  // Base styles
                  "w-12 h-12 text-center text-lg font-semibold bg-swipe-pink-100",
                  // Border styles
                  "border-[0.5px] border-solid border-swipe-gray-200",
                  // Focus styles
                  "focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent",
                  // Disabled styles
                  "disabled:cursor-not-allowed disabled:opacity-50",
                  // Text color
                  "text-foreground",
                  roundedClass
                )}
              />
              {/* Show separator after specified index */}
              {index === separatorIndex - 1 && index !== length - 1 && (
                <Separator className="w-5! mx-2" />
              )}
            </React.Fragment>
          );
        })}
      </div>
    );
  }
);

OtpInput.displayName = "OtpInput";
