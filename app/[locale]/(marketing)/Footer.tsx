'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import BriefFormSheet from '@/components/brief-form/BriefFormSheet';
import Link from 'next/link';
import { Logo } from '@/components/Logo';

const CYCLE_WORDS = ['delightful', 'memorable', 'extraordinary', 'intelligent'];

export default function Footer() {
    const [wordIndex, setWordIndex] = useState(0);
    const [fading, setFading] = useState(false);
    const [isSheetOpen, setIsSheetOpen] = useState(false);

    const pathname = usePathname();
    // Hide the "Let's make → something …" headline on the contact page.
    const isContact = pathname?.endsWith('/contact');

    useEffect(() => {
        const interval = setInterval(() => {
            setFading(true);
            const t = setTimeout(() => {
                setWordIndex((i) => (i + 1) % CYCLE_WORDS.length);
                setFading(false);
            }, 350);
            return () => clearTimeout(t);
        }, 2600);
        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <footer className="w-full px-5 pt-8 text-[#14231A] antialiased sm:px-10 pb-10 lg:px-20 ">
                {/* Headline — clickable, opens the brief form (hidden on contact) */}
                {!isContact && (
                <button
                    type="button"
                    onClick={() => setIsSheetOpen(true)}
                    className="mb-10 block w-full text-left text-[clamp(2.4rem,6.4vw,4.6rem)] font-semibold leading-[1.05] tracking-[-0.02em] sm:mb-14 lg:mb-16 cursor-pointer"
                >
                    <span className="group flex items-center gap-2 text-[#14231A]">
                        Let&rsquo;s make{' '}
                        <span className="inline-block transition-transform duration-300 group-hover:translate-x-2.5">
                            →
                        </span>
                    </span>
                    <span className="block text-[#14231A]">
                        something{' '}
                        <span
                            className={`inline-block text-[#7FD65E] transition-all duration-300 ${fading ? 'translate-y-2 opacity-0 blur-sm' : 'translate-y-0 opacity-100 blur-0'
                                }`}
                        >
                            {CYCLE_WORDS[wordIndex]}
                        </span>
                    </span>
                </button>
                )}

                {/* Contact columns */}
                <div className="flex flex-col sm:flex-row gap-2 items-center">
                    <div className="flex flex-wrap items-center gap-2 text-sm font-medium">
                        <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="opacity-80">
                            <circle cx={12} cy={12} r={9} />
                            <path d="M3 12h18M12 3c2.8 2.6 4.2 5.8 4.2 9s-1.4 6.4-4.2 9c-2.8-2.6-4.2-5.8-4.2-9s1.4-6.4 4.2-9z" />
                        </svg>
                        I work globally
                            <span>  Say hello → </span>
                    </div>



                   <div>
                     <a href="mailto:aly.abdallah.allam@gmail.com" className="text-[0.95rem] text-[#0F1D07]/50 hover:text-[#0F1D07]">
                        aly.abdallah.allam@gmail.com
                    </a>
                   </div>


                </div>

                <hr className="border-t border-[#D8D2BF] my-4" />

                {/* Bottom bar */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-4">
                        <span className="text-[1.15rem] font-bold tracking-[-0.01em]">
                            <Logo/>
                        </span>
                        <span className="text-sm text-[#6E7266]">
                            © 2026 - All rights reserved
                        </span>
                    </div>
                    <div className="flex gap-6">
                        <Link href="#" className="text-sm hover:underline">
                            LinkedIn
                        </Link>
                    </div>
                </div>
            </footer>

            {/* Shared brief form sheet */}
            <BriefFormSheet
                isOpen={isSheetOpen}
                onClose={() => setIsSheetOpen(false)}
            />
        </>
    );
}