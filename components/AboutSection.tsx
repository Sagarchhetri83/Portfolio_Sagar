"use client";

/* cspell:ignore Intellecthon Aviskaar AVISHKAAR Makerfest Sagar Chhetri MERN hackathons */

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";

const achievements = [
    {
        src: "/images/Intellecthon.jpg",
        alt: "Intellecthon",
        badge: "🥇 1st Place",
        label: "Intellecthon",
        desc: "National Hackathon 1st place in Education Domain. Organized by Prince Shri Venkateswara Padmavathi Engineering College.",
    },
    {
        src: "/images/Ignitron.jpg",
        alt: "Ignitron 2K25",
        badge: "🥇 1st Place",
        label: "Ignitron 2K25",
        desc: "National Hackathon 1st place in Education Domain. AI-driven scalable solution. Hosted by GM University.",
    },
    {
        src: "/images/Toycathon.jpg",
        alt: "Toycathon",
        badge: "🥇 1st Place",
        label: "Vadodara Toycathon '25",
        desc: "Won 1st place with an innovative EdTech solution. Organized by PIERC Cell, Parul University.",
    },
    {
        src: "/images/Makerfest.jpg",
        alt: "MakerFest",
        badge: "Startup Showcase",
        label: "MakerFest Vadodara",
        desc: "Selected among 10,000+ applicants to showcase EduCatch. Received feedback from industry experts.",
    },
    {
        src: "/images/techexpo.jpg",
        alt: "Tech Expo",
        badge: "💡 Showcase",
        label: "Tech Expo",
        desc: "Presented EduCatch to professionals, gaining real-world insights and feedback on product development.",
    },
    {
        src: "/images/Aviskaar.jpg",
        alt: "AVISHKAAR '25",
        badge: "🥈 2nd Runner-Up",
        label: "AVISHKAAR '25",
        desc: "National Hackathon  2nd Runner-Up in Education Domain. Focused on real-world impact.",
    },
];

function AchievementCard({
    item,
    i,
    scrollYProgress,
}: {
    item: typeof achievements[0];
    i: number;
    scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
    const total = achievements.length;
    const [isHovered, setIsHovered] = useState(false);

    const stackDepth = total - 1 - i;
    const initialX = stackDepth * 5;
    const initialY = -stackDepth * 5;
    const initialScale = 1 - (total - 1 - stackDepth) * 0.04;

    const fanIndex = total - 1 - i;
    const indexFromLeft = fanIndex - (total - 1) / 2;
    const targetX = indexFromLeft * 115;
    const targetY = Math.abs(indexFromLeft) * 15;
    const targetRotate = indexFromLeft * 5;

    const x      = useTransform(scrollYProgress, [0, 0.5], [initialX, targetX]);
    const y      = useTransform(scrollYProgress, [0, 0.5], [initialY, targetY]);
    const rotate = useTransform(scrollYProgress, [0, 0.5], [0, targetRotate]);
    const scale  = useTransform(scrollYProgress, [0, 0.5], [initialScale, 1]);

    return (
        <motion.div
            className="absolute w-[155px] h-[195px] sm:w-[190px] sm:h-[235px] lg:w-[210px] lg:h-[260px] bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-[0_6px_24px_rgb(0,0,0,0.10)] flex flex-col cursor-pointer"
            style={{
                x,
                y,
                rotate,
                scale,
                zIndex: isHovered ? 50 : total - 1 - i,
                transformOrigin: "bottom center",
                willChange: "transform",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
            }}
            whileHover={{
                scale: 1.13,
                rotate: 0,
                boxShadow: "0 32px 64px -12px rgba(0,0,0,0.32)",
                transition: { duration: 0.3, ease: "easeOut" },
            }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
        >
            {/* Image */}
            <div className="relative w-full h-[115px] sm:h-[148px] lg:h-[165px] flex-shrink-0 overflow-hidden">
                <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 300px"
                    className={`object-cover transition-transform duration-500 ${
                        isHovered ? "scale-105" : "scale-100"
                    }`}
                />
                {/* Badge overlay */}
                <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-sm text-white text-[8px] sm:text-[9px] font-semibold px-2 py-0.5 rounded-full">
                    {item.badge}
                </div>
            </div>

            {/* Bottom panel: crossfade between label and description */}
            <div className="flex-grow relative overflow-hidden">
                <AnimatePresence mode="wait">
                    {!isHovered ? (
                        <motion.div
                            key="label"
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2 }}
                            className="absolute inset-0 flex items-center justify-center px-2.5 py-2"
                        >
                            <p className="text-[10px] sm:text-[11px] font-bold text-gray-900 leading-tight text-center">
                                {item.label}
                            </p>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="desc"
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2 }}
                            className="absolute inset-0 flex flex-col justify-center px-2.5 py-2"
                        >
                            <p className="text-[9px] sm:text-[10px] font-bold text-gray-900 mb-1 leading-tight">{item.label}</p>
                            <p className="text-[7px] sm:text-[8px] text-gray-500 leading-snug">{item.desc}</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}

export default function AboutSection() {
    // Tall scroll wrapper — 300vh gives "scroll space" for the pinned animation
    const wrapperRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: wrapperRef,
        offset: ["start start", "end end"],
    });

    return (
        // Outer wrapper: 200vh tall — enough for smooth animation without long scroll
        <div ref={wrapperRef} id="about" className="relative" style={{ height: "200vh" }}>

            {/* Sticky inner — stays pinned to viewport while user scrolls through 300vh */}
            <div className="sticky top-0 h-screen overflow-hidden bg-white flex items-center">
                <div className="w-full px-4 sm:px-6 lg:px-6 max-w-6xl lg:mx-0 lg:ml-6 mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center lg:place-items-stretch">

                        {/* ── Left: Text ── */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="space-y-5 sm:space-y-6 lg:space-y-7 lg:pr-8"
                        >
                            <div className="space-y-2">
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <span className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-black ml-2">About</span>
                                </motion.div>

                                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[38px] font-heading font-bold leading-[1.15] tracking-tight text-left">
                                    <span className="block">Turning Vision into <span className="text-[#B91C1C]">Interactive</span>,</span>
                                    <span className="block"><span className="text-[#B91C1C]">Dynamic</span>, and <span className="text-[#B91C1C]">Scalable</span></span>
                                    <span className="block">Website.</span>
                                </h2>
                            </div>

                            <div className="space-y-4 sm:space-y-5 text-sm sm:text-base md:text-[15px] font-normal leading-6 sm:leading-7 text-neutral-700 max-w-xl">
                                <p>Hi, I'm Sagar Chhetri Full-Stack Developer and Cybersecurity student based in India. I build secure, scalable, and visually engaging digital solutions by combining design with solid engineering.</p>
                                <p>I specialize in modern web applications using React, Next.js, and the MERN stack, with a strong focus on performance, user experience, and system architecture.</p>
                                <p>I've led teams to win national-level hackathons, including Ignitron 2K25 and Intellecthon, and secured 2nd Runner-Up at AVISHKAAR '25, strengthening my skills in rapid problem-solving and execution.</p>
                                <p>Beyond development, I'm the founder of EduCatch and a tech writer on Medium, sharing insights on AI, cybersecurity, and real-world tech.</p>
                            </div>
                        </motion.div>

                        {/* ── Right: Achievements Deck ── */}
                        <div className="w-full lg:w-auto ml-auto lg:justify-self-end">
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                className="mb-3 sm:mb-4"
                            >
                                <span className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-black">Achievements</span>
                            </motion.div>

                            {/* Card deck container */}
                            <div className="relative w-full h-[280px] sm:h-[320px] md:h-[380px] lg:h-[420px] flex items-center justify-center">
                                {achievements.map((item, i) => (
                                    <AchievementCard
                                        key={i}
                                        item={item}
                                        i={i}
                                        scrollYProgress={scrollYProgress}
                                    />
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
