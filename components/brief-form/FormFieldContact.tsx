"use client";

import { Control, FieldValues } from "react-hook-form";
import { TextInput } from "@/components/form-inputs/TextInput";

interface FormFieldContactProps<T extends FieldValues> {
    control: Control<T>;
}

export default function FormFieldContact<T extends FieldValues>({
    control,
}: FormFieldContactProps<T>) {
    return (
        <div className="flex flex-col gap-3">
            <p className="text-lg font-semibold">
                How shall we contact you?
                <span className="text-destructive ml-1">*</span>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
                <TextInput
                    control={control}
                    name="phone"
                    label=""
                    type="tel"
                    placeholder="Phone Number"
                    variant="underline"
                    className="[&_label]:hidden"
                />
                <TextInput
                    control={control}
                    name="email"
                    label=""
                    type="email"
                    placeholder="Email Address"
                    variant="underline"
                    className="[&_label]:hidden"
                />
            </div>
        </div>
    );
}