"use client";

export default function FormFieldAttachments() {
    return (
        <div className="flex flex-col gap-3">
            <label className="text-lg font-semibold">
                Please attach any relevant documents
            </label>
            <p className="text-black/40 text-base -mt-1">
                Maximum 30MB total.
            </p>
            <label className="mt-2 flex items-center justify-center border-2 border-dashed border-black/20 rounded-2xl h-32 cursor-pointer hover:border-black/35 transition-colors">
                <input type="file" multiple className="hidden" />
                <span className="text-black/40 text-base">
                    Drag file(s) here, or click to select from your device.
                </span>
            </label>
        </div>
    );
}