"use client";

import { Control, FieldValues, Path } from "react-hook-form";
import {
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form";
import { PROJECT_TYPES } from "./types";

interface FormFieldProjectTypesProps<T extends FieldValues> {
    control: Control<T>;
}

export default function FormFieldProjectTypes<T extends FieldValues>({
    control,
}: FormFieldProjectTypesProps<T>) {
    return (
        <FormField
            control={control}
            name={"projectTypes" as Path<T>}
            render={({ field }) => {
                const toggleProjectType = (type: string) => {
                    const current = (field.value as string[]) ?? [];
                    const next = current.includes(type)
                        ? current.filter((t) => t !== type)
                        : [...current, type];
                    field.onChange(next);
                };

                return (
                    <FormItem>
                        <label className="text-lg font-semibold">Type of project</label>
                        <p className="text-black/40 text-base -mt-1">
                            Select all that may apply
                        </p>
                        <div className="flex flex-wrap gap-x-8 gap-y-4 mt-2">
                            {PROJECT_TYPES.map((type) => {
                                const checked = (field.value as string[])?.includes(type);
                                return (
                                    <label
                                        key={type}
                                        className="flex items-center gap-3 cursor-pointer select-none"
                                    >
                                        <span
                                            onClick={() => toggleProjectType(type)}
                                            className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${checked
                                                ? "bg-[#a78bfa] border-[#a78bfa]"
                                                : "border-black/25 bg-transparent"
                                                }`}
                                        >
                                            {checked && (
                                                <svg
                                                    width="14"
                                                    height="14"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="white"
                                                    strokeWidth="3"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <polyline points="20 6 9 17 4 12" />
                                                </svg>
                                            )}
                                        </span>
                                        <span className="text-lg font-medium text-[#3f3a56]">
                                            {type}
                                        </span>
                                    </label>
                                );
                            })}
                        </div>
                        <FormMessage />
                    </FormItem>
                );
            }}
        />
    );
}