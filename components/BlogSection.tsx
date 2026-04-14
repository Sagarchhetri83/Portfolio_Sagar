"use client";

import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import Link from "next/link";

export default function BlogSection() {
    return (
        <section id="writing" className="py-16 sm:py-24 bg-foreground text-background relative overflow-hidden">
            {/* Abstract bg shapes */}
            <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

            <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto space-y-6 sm:space-y-8"
                >
                    <BookOpen className="w-8 sm:w-12 h-8 sm:h-12 mx-auto text-blue-400" />
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">Writing on Medium</h2>
                    <p className="text-lg sm:text-xl opacity-80 leading-relaxed font-light">
                        "I write about AI, cybersecurity, psychology, and neuroscience in simple language for beginners and professionals."
                    </p>
                    <div className="pt-2 sm:pt-4">
                        <Link
                            href="https://medium.com/@sagarchhetri1243"
                            target="_blank"
                            className="inline-flex h-12 animate-shimmer items-center justify-center rounded-full border border-slate-800 bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%] px-8 font-medium text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50"
                        >
                            Read on Medium
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
