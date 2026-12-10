"use client";

import { UseFormRegister } from "react-hook-form";
import { BriefFormValues } from "./types";

interface FormFieldDetailsProps {
    register: UseFormRegister<BriefFormValues>;
}

export default function FormFieldDetails({ register }: FormFieldDetailsProps) {
    return (
        <div className="flex flex-col gap-3">
            <label className="text-lg font-semibold">
                Tell us about the project
            </label>
            <p className="text-black/40 text-base -mt-1">
                Let us know how we can help
            </p>
            <textarea
                rows={6}
                {...register("details")}
                className="w-full mt-2 p-5 rounded-2xl border border-black/15 bg-transparent text-lg placeholder:text-black/35 focus:outline-none focus:border-[#a78bfa] transition-colors resize-none"
            />
        </div>
    );
}