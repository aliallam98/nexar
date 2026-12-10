"use client";

import { Control, FieldValues } from "react-hook-form";
import { TextInput } from "@/components/form-inputs/TextInput";

interface FormFieldBudgetTimelineProps<T extends FieldValues> {
    control: Control<T>;
}

export default function FormFieldBudgetTimeline<T extends FieldValues>({
    control,
}: FormFieldBudgetTimelineProps<T>) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
            <TextInput
                control={control}
                name="budget"
                label="Budget expectation"
                placeholder="A transparent budget will help us ensure expectations are met."
                variant="underline"
                required
            />
            <TextInput
                control={control}
                name="timeline"
                label="Timeline"
                placeholder="If you have an ideal timeline or deadline, please let us know."
                variant="underline"
            />
        </div>
    );
}