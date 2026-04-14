"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Github } from "lucide-react";
import Link from "next/link";

const projects = [
    {
        title: "CodeLock",
        tagline: "Secure 3D Password Generator",
        desc: "Custom password length + symbols + strength meter + copy button.",
        tech: ["HTML", "JavaScript", "CSS"],
        color: "bg-blue-500",
        link: "#"
    },
    {
        title: "DecepTron",
        tagline: "AI-Powered Cybersecurity Honeypot",
        desc: "Detects, logs, analyzes malicious activities in real-time.",
        tech: ["Python", "AI", "Cybersecurity"],
        color: "bg-purple-600",
        link: "#"
    },
    {
        title: "NewsOrbit",
        tagline: "News Aggregator App",
        desc: "Fetch real-time news using APIs. Clean UI + user navigation.",
        tech: ["React", "API", "UI/UX"],
        color: "bg-orange-500",
        link: "#"
    },
    {
        title: "Bus Tracker",
        tagline: "Real-time Transportation Application",
        desc: "Real-time tracking + route management system.",
        tech: ["JavaScript", "Node.js", "Firebase"],
        color: "bg-emerald-500",
        link: "#"
    }
];

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function FeaturedWork() {
    const containerRef = useRef<HTMLElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const textRevealRef = useRef<HTMLParagraphElement>(null);
    const textContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const cards = gsap.utils.toArray(".project-card");

        // STEP 1: START PERFECTLY STRAIGHT (No static tilt)
        gsap.set(cards, {
            rotate: 0,
            y: 0,
            scale: 1,
        });

        // ── TEXT PREPARATION ──
        const text = textRevealRef.current;
        if (text) {
            const words = text.innerText.split(" ");
            text.innerHTML = words
                .map((word) => `<span class="word" style="display:inline-block;opacity:0;transform:translateY(20px)">${word}</span>`)
                .join(" ");
        }

        // ── UNIFIED TIMELINE ──
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "+=2500", // Reduced from 3500 for faster scrolling
                scrub: 0.3,
                pin: true,
            }
        });

        // Part 0: CURVE FORMATION (Bends dynamically as you scroll)
        cards.forEach((card: any, i) => {
            const center = (cards.length - 1) / 2;
            const distance = i - center;

            tl.to(card, {
                rotate: distance * 8,              // custom rotation curve
                y: Math.abs(distance) * 80,        // deeper arc
                scale: 1 - Math.abs(distance) * 0.1, // center bigger
                ease: "power2.out",
                duration: 1
            }, 0); // Trigger this smoothly right at the start of the scroll `0`
        });

        // Part 1: HORIZONTAL SCROLL
        tl.to(trackRef.current, {
            x: () => {
                if (trackRef.current) {
                    return -(trackRef.current.scrollWidth);
                }
                return 0;
            },
            ease: "none",
            duration: 2 // Emphasize track scrolling time allocation
        });

        // Part 2: TEXT CONTAINER FADE-IN
        if (textContainerRef.current) {
            tl.from(textContainerRef.current, {
                opacity: 0,
                y: 40,
                duration: 0.5,
                ease: "none"
            }, "-=0.3"); // Starts fading in just as the track exits
        }

        // Part 3: WORD-BY-WORD REVEAL
        if (text) {
            const spans = text.querySelectorAll(".word");
            tl.to(spans, {
                opacity: 1,
                y: 0,
                color: "#000000",
                stagger: {
                    each: 0.05,
                    from: "start"
                },
                ease: "power2.out",
                duration: 1.2
            });
        }

        return () => {
            tl.kill();
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <section ref={containerRef} id="work" className="relative min-h-screen bg-white pointer-events-auto">
            {/* STICKY CONTAINER */}
            <div className="sticky top-0 min-h-screen w-full overflow-hidden flex flex-col justify-center bg-white pointer-events-none">
                {/* ── TOP LEFT BACKGROUND TITLE ── */}
                <div className="absolute top-4 sm:top-8 md:top-12 w-full z-20 pointer-events-none overflow-hidden">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                        <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-[100px] font-bold text-gray-400/80 uppercase tracking-tighter leading-none -ml-4 sm:-ml-8 md:-ml-[120px] lg:-ml-[120px]">
                            PROJECTS
                        </h2>
                    </div>
                </div>

                {/* ── CENTRAL REVEAL TEXT (Appears after boxes leave) ── */}
                <div ref={textContainerRef} className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none px-4 sm:px-6 mt-12 sm:mt-16 md:mt-24">
                    <p ref={textRevealRef} className="max-w-3xl text-center text-lg sm:text-2xl md:text-3xl lg:text-4xl font-medium leading-[1.4] sm:leading-[1.5]">
                        Lets work together to create something awesome and beautiful. Whether you have a project in mind or just want to say hi, feel free to get in touch.
                    </p>
                </div>

                {/* ── HORIZONTAL SCROLLING TRACK ── */}
                <div
                    ref={trackRef}
                    className="flex items-center h-full gap-3 sm:gap-6 md:gap-12 pl-[80vw] sm:pl-[100vw] md:pl-[120vw] pr-[30vw] sm:pr-[50vw] w-max relative z-10 pt-12 sm:pt-20"
                >
                    {projects.map((project, idx) => (
                        <div
                            key={idx}
                            className="project-card relative shrink-0 w-[280px] sm:w-[350px] md:w-[500px] lg:w-[640px] bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] cursor-pointer group"
                        >
                            <div className={`h-[180px] sm:h-[240px] md:h-[320px] lg:h-[380px] ${project.color} relative overflow-hidden`}>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-80" />
                                <div className="absolute bottom-3 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 text-white transform transition-transform duration-500 group-hover:translate-y-[-5px]">
                                    <h3 className="text-lg sm:text-2xl md:text-3xl font-bold font-heading mb-0.5 sm:mb-1">{project.title}</h3>
                                    <p className="opacity-90 font-medium text-xs sm:text-sm md:text-base">{project.tagline}</p>
                                </div>
                            </div>
                            <div className="p-4 sm:p-6 md:p-8">
                                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-5">
                                    {project.tech.map((t) => (
                                        <span key={t} className="px-2.5 sm:px-3 py-0.5 sm:py-1 bg-gray-50 border border-gray-100 text-neutral-600 text-[8px] sm:text-[10px] md:text-xs font-semibold rounded-full uppercase tracking-wider">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                                <p className="text-neutral-500 mb-6 sm:mb-8 leading-relaxed text-xs sm:text-sm md:text-base line-clamp-2">
                                    {project.desc}
                                </p>
                                <div className="flex items-center justify-between">
                                    <Link href={project.link} className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-bold text-black group-hover:text-blue-600 transition-colors uppercase tracking-wide">
                                        View Project <ExternalLink size={14} strokeWidth={2.5} className="sm:w-[16px]" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function ArrowRightIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
        </svg>
    );
}
