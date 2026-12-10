"use client";

import ScrollExpandSheet from "@/components/ScrollExpandSheet";
import BriefSheetHeader from "./BriefSheetHeader";
import BriefForm from "./BriefForm";

interface BriefFormSheetProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function BriefFormSheet({ isOpen, onClose }: BriefFormSheetProps) {
    return (
        <ScrollExpandSheet
            isOpen={isOpen}
            onClose={onClose}
            bgColor="#EDEBE3"
            headerContent={<BriefSheetHeader />}
        >
            <BriefForm />
        </ScrollExpandSheet>
    );
}