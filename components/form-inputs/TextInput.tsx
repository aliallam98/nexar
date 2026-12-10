/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { Control, FieldValues, Path } from "react-hook-form";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { cn } from "../../lib/utils";
import { Loader } from "lucide-react";

type InputVariant = "default" | "underline";

interface TextInputComponentProps<T extends FieldValues>
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "name"> {
  name: Path<T>;
  label: string;
  control: Control<any>;
  loading?: boolean;
  description?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  variant?: InputVariant;
  required?: boolean;
}

type LoadingInputProps = Pick<
  TextInputComponentProps<any>,
  | "label"
  | "className"
  | "description"
  | "placeholder"
  | "disabled"
  | "type"
  | "variant"
>;

const UNDERLINE_RESTING = "#00000026"; // black/15
const UNDERLINE_FOCUS = "#a78bfa";

const underlineInputClass = cn(
  "border-0 rounded-none bg-transparent px-0 pb-3 text-lg shadow-none",
  "placeholder:text-black/35",
  "focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
);

const underlineLabelClass = "text-lg font-semibold text-[#0F1D07]";

function LoadingInput({
  label,
  className,
  description,
  variant = "default",
  ...props
}: LoadingInputProps) {
  const isUnderline = variant === "underline";
  return (
    <FormItem className={cn("opacity-50 pointer-events-none", className)}>
      <FormLabel className={isUnderline ? underlineLabelClass : undefined}>
        {label}
      </FormLabel>
      <FormControl>
        <div
          className="relative"
          style={
            isUnderline
              ? { borderBottom: `2px solid ${UNDERLINE_RESTING}` }
              : undefined
          }
        >
          <Input
            disabled
            placeholder="Loading…"
            className={isUnderline ? underlineInputClass : undefined}
            {...props}
          />
          <div
            className={cn(
              "absolute inset-y-0 right-0 flex items-center",
              isUnderline ? "pr-0" : "pr-3"
            )}
          >
            <Loader
              size={20}
              strokeWidth={1.5}
              className="animate-spin text-muted-foreground"
            />
          </div>
        </div>
      </FormControl>
      {description && <FormDescription>{description}</FormDescription>}
    </FormItem>
  );
}

export function TextInput<T extends FieldValues>({
  name,
  label,
  control,
  loading = false,
  description,
  leftIcon,
  rightIcon,
  className,
  variant = "default",
  required = false,
  onFocus,
  onBlur,
  ...inputProps
}: TextInputComponentProps<T>) {
  const isUnderline = variant === "underline";
  const [isFocused, setIsFocused] = useState(false);

  if (loading) {
    return (
      <LoadingInput
        label={label}
        className={className}
        description={description}
        variant={variant}
        {...inputProps}
      />
    );
  }

  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => (
        <FormItem className={className}>
          <FormLabel className={isUnderline ? underlineLabelClass : undefined}>
            {label}
            {(required || error?.type === "required") && (
              <span className="text-destructive ml-1">*</span>
            )}
          </FormLabel>
          <FormControl>
            <div
              className="relative transition-colors duration-200"
              style={
                isUnderline
                  ? {
                    borderBottom: `2px solid ${isFocused ? UNDERLINE_FOCUS : UNDERLINE_RESTING
                      }`,
                  }
                  : undefined
              }
            >
              {leftIcon && (
                <div className="absolute inset-y-0 left-0 flex items-center pl-3">
                  {leftIcon}
                </div>
              )}
              <Input
                placeholder={inputProps.placeholder}
                {...field}
                value={field.value ?? ""}
                onFocus={(e) => {
                  setIsFocused(true);
                  onFocus?.(e);
                  field.onBlur; // no-op, keeps field intact
                }}
                onBlur={(e) => {
                  setIsFocused(false);
                  field.onBlur();
                  onBlur?.(e);
                }}
                className={cn(
                  isUnderline && underlineInputClass,
                  isUnderline && isFocused && "placeholder:text-[#a78bfa]",
                  leftIcon && (isUnderline ? "pl-6" : "pl-10"),
                  rightIcon && (isUnderline ? "pr-6" : "pr-10")
                )}
                style={
                  isUnderline && isFocused
                    ? { color: undefined } // input text color untouched; placeholder handled by class below
                    : undefined
                }
                {...inputProps}
              />
              {rightIcon && (
                <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                  {rightIcon}
                </div>
              )}
            </div>
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}