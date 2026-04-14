"use client";

import { Github, Linkedin } from "lucide-react";
import Link from "next/link";

function MediumIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42zm2.04 0c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75c.66 0 1.19 2.58 1.19 5.75z"/>
        </svg>
    );
}

export default function ContactSection() {
    return (
        <footer className="py-6 sm:py-8 md:py-10 bg-white border-t border-slate-100">
            <div className="flex flex-col items-center text-center gap-3 sm:gap-4">

                {/* GET IN TOUCH */}
                <p className="text-[10px] sm:text-xs uppercase tracking-widest text-slate-900 font-medium">
                    Get in Touch
                </p>

                {/* SOCIAL ICONS */}
                <div className="flex items-center gap-4 sm:gap-5 mt-2 sm:mt-4">
                    <Link
                        href="https://www.linkedin.com/in/sagar-chhetri-16127a2ba"
                        target="_blank"
                        className="text-slate-900 hover:text-slate-500 transition-colors duration-300"
                        aria-label="LinkedIn"
                    >
                        <Linkedin size={18} className="sm:w-[20px] sm:h-[20px]" />
                    </Link>
                    <Link
                        href="https://github.com/Sagarchhetri83"
                        target="_blank"
                        className="text-slate-900 hover:text-slate-500 transition-colors duration-300"
                        aria-label="GitHub"
                    >
                        <Github size={18} className="sm:w-[20px] sm:h-[20px]" />
                    </Link>
                    <Link
                        href="https://medium.com/@sagarchhetri1243"
                        target="_blank"
                        className="text-slate-900 hover:text-slate-500 transition-colors duration-300"
                        aria-label="Medium"
                    >
                        <MediumIcon />
                    </Link>
                </div>

                {/* COPYRIGHT */}
                <p className="mt-4 sm:mt-6 text-[10px] sm:text-[11px] text-slate-900 tracking-wide">
                    &copy; 2026 Sagar Chhetri. All rights reserved.
                </p>

            </div>
        </footer>
    );
}
