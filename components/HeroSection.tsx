"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import { SiMongodb, SiExpress, SiNodedotjs, SiNextdotjs } from "react-icons/si";
import { FaReact } from "react-icons/fa";

const cards = [
    { name: "MongoDB", icon: <SiMongodb className="text-4xl md:text-6xl" />, color: "bg-green-600", rotate: -35, x: -200, y: 80, z: 1 },
    { name: "Express", icon: <SiExpress className="text-4xl md:text-6xl" />, color: "bg-neutral-800", rotate: -17, x: -100, y: 20, z: 2 },
    { name: "React", icon: <FaReact className="text-4xl md:text-6xl animate-spin-slow" />, color: "bg-slate-900", rotate: 0, x: 0, y: 0, z: 3 },
    { name: "Node.js", icon: <SiNodedotjs className="text-4xl md:text-6xl" />, color: "bg-emerald-600", rotate: 17, x: 100, y: 20, z: 2 },
    { name: "Next.js", icon: <SiNextdotjs className="text-4xl md:text-6xl" />, color: "bg-black", rotate: 35, x: 200, y: 80, z: 1 },
];

function FanCard({
    card,
    scrollY,
}: {
    card: typeof cards[0];
    scrollY: ReturnType<typeof useScroll>["scrollY"];
}) {
    // Cards start OPEN at scroll 0, and STACK (0) at scroll 300
    const rotate = useTransform(scrollY, [0, 300], [card.rotate, 0], { clamp: true });
    const x = useTransform(scrollY, [0, 300], [card.x, 0], { clamp: true });
    const y = useTransform(scrollY, [0, 300], [card.y, 0], { clamp: true });

    return (
        <motion.div
            className={`absolute bottom-0 w-32 h-32 md:w-48 md:h-48 rounded-3xl shadow-2xl flex flex-col items-center justify-center gap-2 md:gap-4 text-white ${card.color}`}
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
            <span className="text-sm md:text-lg font-bold tracking-wide uppercase">{card.name}</span>
        </motion.div>
    );
}

export default function HeroSection() {

    // Track raw window scrollY in pixels — fan opens within 300px of scroll
    const { scrollY } = useScroll();

    return (
        <section className="min-h-screen flex flex-col items-center justify-center pt-15 -mt-12 px-6 relative bg-white">
            {/* Top Info */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center gap-2 mb-12 text-sm md:text-base text-muted-foreground font-medium tracking-widest uppercase"
            >
                <div className="flex items-center gap-2">
                    <MapPin size={14} />
                    <span>Vadodara, India</span>
                </div>
                <div className="flex items-center gap-2">
                    <Mail size={14} />
                    <span className="text-gray-400 normal-case">sagarchhetri1243@gmail.com</span>
                </div>
            </motion.div>

            {/* Main Heading */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center z-10 mb-8"
            >
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-medium tracking-tight text-foreground mb-4 uppercase">
                    <div>Sagar</div>
                    <div>Chhetri</div>
                </h1>
                <p className="text-sm md:text-base font-medium tracking-wide text-muted-foreground font-heading">
                    Full Stack Enthusiast & Cybersecurity Student
                </p>
            </motion.div>

            {/* Fan Cards */}
            <div className="relative w-full h-[380px] flex justify-center items-end -mt-24 pb-8">
                {cards.map((card) => (
                    <FanCard key={card.name} card={card} scrollY={scrollY} />
                ))}
            </div>
        </section>
    );
}
