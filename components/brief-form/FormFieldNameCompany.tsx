"use client";

import { Control, FieldValues } from "react-hook-form";
import { TextInput } from "@/components/form-inputs/TextInput";

interface FormFieldNameCompanyProps<T extends FieldValues> {
    control: Control<T>;
}

export default function FormFieldNameCompany<T extends FieldValues>({
    control,
}: FormFieldNameCompanyProps<T>) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
            <TextInput
                control={control}
                name="name"
                label="What's your name?"
                placeholder="Your name here"
                variant="underline"
                required
            />
            <TextInput
                control={control}
                name="company"
                label="Name of your company?"
                placeholder="Widgets, Inc"
                variant="underline"
                required
            />
        </div>
    );
}