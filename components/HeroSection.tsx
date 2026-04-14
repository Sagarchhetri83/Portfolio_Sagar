"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import React from "react";
import { Mail, MapPin } from "lucide-react";
import { SiMongodb, SiExpress, SiNodedotjs, SiNextdotjs } from "react-icons/si";
import { FaReact } from "react-icons/fa";

const cards = [
    { name: "MongoDB", icon: <SiMongodb className="text-3xl sm:text-4xl md:text-6xl" />, color: "bg-green-600", rotate: -35, x: -200, y: 100, z: 1, mobileX: -110, mobileY: 60 },
    { name: "Express", icon: <SiExpress className="text-3xl sm:text-4xl md:text-6xl" />, color: "bg-neutral-800", rotate: -17, x: -100, y: 40, z: 2, mobileX: -55, mobileY: 25 },
    { name: "React", icon: <FaReact className="text-3xl sm:text-4xl md:text-6xl animate-spin-slow" />, color: "bg-slate-900", rotate: 0, x: 0, y: 0, z: 3, mobileX: 0, mobileY: 0 },
    { name: "Node.js", icon: <SiNodedotjs className="text-3xl sm:text-4xl md:text-6xl" />, color: "bg-emerald-600", rotate: 17, x: 100, y: 40, z: 2, mobileX: 55, mobileY: 25 },
    { name: "Next.js", icon: <SiNextdotjs className="text-3xl sm:text-4xl md:text-6xl" />, color: "bg-black", rotate: 35, x: 200, y: 100, z: 1, mobileX: 110, mobileY: 60 },
];

function FanCard({
    card,
    scrollY,
    isMobile,
}: {
    card: typeof cards[0];
    scrollY: ReturnType<typeof useScroll>["scrollY"];
    isMobile: boolean;
}) {
    // Cards start OPEN at scroll 0, and STACK (0) at scroll 300
    const cardX = isMobile ? card.mobileX : card.x;
    const cardY = isMobile ? card.mobileY : card.y;
    const rotate = useTransform(scrollY, [0, 300], [card.rotate, 0], { clamp: true });
    const x = useTransform(scrollY, [0, 300], [cardX, 0], { clamp: true });
    const y = useTransform(scrollY, [0, 300], [cardY, 0], { clamp: true });

    return (
        <motion.div
            className={`absolute bottom-0 w-24 h-24 sm:w-28 sm:h-28 md:w-48 md:h-48 rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col items-center justify-center gap-1 sm:gap-2 md:gap-4 text-white ${card.color}`}
            style={{
                rotate,
                x,
                y,
                zIndex: card.z,
                willChange: "transform",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                perspective: 1000,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            whileHover={{
                y: card.y - 40,
                rotate: 0,
                zIndex: 10,
                scale: 1.08,
                transition: { duration: 0.15, ease: "easeOut" },
            }}
        >
            {card.icon}
            <span className="text-xs sm:text-sm md:text-lg font-bold tracking-wide uppercase">{card.name}</span>
        </motion.div>
    );
}

export default function HeroSection() {

    // Track raw window scrollY in pixels — fan opens within 300px of scroll
    const { scrollY } = useScroll();
    const [isMobile, setIsMobile] = React.useState(false);

    React.useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    return (
        <section className="min-h-screen flex flex-col items-center justify-center pt-12 sm:pt-15 -mt-8 sm:-mt-12 px-4 sm:px-6 relative bg-white">
            {/* Top Info - Absolute positioned at top */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute top-12 sm:top-16 md:top-20 left-0 right-0 flex flex-col items-center gap-1 sm:gap-1.5 px-4 text-[10px] sm:text-xs md:text-sm text-muted-foreground font-medium tracking-widest uppercase"
            >
                <div className="flex items-center gap-1.5 sm:gap-2">
                    <MapPin size={10} className="sm:w-3 sm:h-3 md:w-[14px] md:h-[14px]" />
                    <span>Vadodara, India</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                    <Mail size={10} className="sm:w-3 sm:h-3 md:w-[14px] md:h-[14px]" />
                    <span className="text-gray-400 normal-case">sagarchhetri1243@gmail.com</span>
                </div>
            </motion.div>

            {/* Main Heading */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center z-10 mb-4 sm:mb-8"
            >
                <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-heading font-medium tracking-tight text-foreground mb-2 sm:mb-4 uppercase">
                    <div>Sagar</div>
                    <div>Chhetri</div>
                </h1>
                <p className="text-xs sm:text-sm md:text-base font-medium tracking-wide text-muted-foreground font-heading">
                    Full Stack Enthusiast & Cybersecurity Student
                </p>
            </motion.div>

            {/* Fan Cards */}
            <div className="relative w-full h-[320px] sm:h-[380px] md:h-[420px] flex justify-center items-end -mt-20 sm:-mt-40 md:-mt-56 pb-4 sm:pb-8">
                {cards.map((card) => (
                    <FanCard key={card.name} card={card} scrollY={scrollY} isMobile={isMobile} />
                ))}
            </div>
        </section>
    );
}
