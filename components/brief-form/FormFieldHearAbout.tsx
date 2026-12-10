"use client";

import { Control, FieldValues } from "react-hook-form";
import { TextInput } from "@/components/form-inputs/TextInput";

interface FormFieldHearAboutProps<T extends FieldValues> {
    control: Control<T>;
}

export default function FormFieldHearAbout<T extends FieldValues>({
    control,
}: FormFieldHearAboutProps<T>) {
    return (
        <TextInput
            control={control}
            name="hearAbout"
            label="How did you hear about us?"
            placeholder="From a friend? From Google?"
            variant="underline"
        />
    );
}