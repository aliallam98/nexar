"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatedButton } from "@/components/animations/AnimatedButton";
import { Form } from "@/components/ui/form";
import { useBriefFormSchema } from "@/hooks/validations/useBriefFormSchema";
import FormFieldNameCompany from "./FormFieldNameCompany";
import FormFieldContact from "./FormFieldContact";
import FormFieldBudgetTimeline from "./FormFieldBudgetTimeline";
import FormFieldProjectTypes from "./FormFieldProjectTypes";
import FormFieldDetails from "./FormFieldDetails";
import FormFieldAttachments from "./FormFieldAttachments";
import FormFieldHearAbout from "./FormFieldHearAbout";
import { BriefFormValues, defaultValues } from "./types";

/**
 * The brief form body. Self-contained and reusable:
 * it can be rendered inline on a page (always visible) or
 * wrapped in a sheet/dialog as a modal.
 */
export default function BriefForm() {
    const briefFormSchema = useBriefFormSchema();

    const form = useForm<BriefFormValues>({
        resolver: zodResolver(briefFormSchema),
        defaultValues,
    });
    const { control, handleSubmit, register } = form;

    const onSubmit = (values: BriefFormValues) => {
        console.log("Brief submitted:", values);
        // TODO: wire up to actual submit handler
    };

    return (
        <Form {...form}>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="max-w-4xl mx-auto flex flex-col gap-14 text-[#0F1D07] pb-16"
            >
                {/* Row 1: Name / Company */}
                <FormFieldNameCompany control={control} />

                {/* Row 2: Contact */}
                <FormFieldContact control={control} />

                {/* Row 3: Budget / Timeline */}
                <FormFieldBudgetTimeline control={control} />

                {/* Type of project */}
                <FormFieldProjectTypes control={control} />

                {/* Tell us about the project */}
                <FormFieldDetails register={register} />

                {/* Attachments */}
                <FormFieldAttachments />

                {/* How did you hear about us */}
                <FormFieldHearAbout control={control} />

                {/* Submit */}
                <AnimatedButton
                    type="submit"
                    className="bg-[#0F1D19]"
                    effectColor="bg-[#90f188]"
                >
                    Submit
                </AnimatedButton>
            </form>
        </Form>
    );
}