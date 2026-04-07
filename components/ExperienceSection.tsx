"use client";

import { motion } from "framer-motion";

const experiences = [
    {
        company: "EduCatch",
        duration: "OCT 2025 – PRESENT",
        location: "Vadodara, Gujarat, India",
        role: "Founder",
        description:
            "Currently building an AI-powered EdTech platform focused on interactive learning experiences and scalable architecture, aimed at transforming how students engage with modern education.",
        points: [
            "Spearheading product development and designing scalable system architecture for long-term growth",
            "Integrating AI-driven learning features to enhance personalization and user engagement",
            "Managing overall product vision, strategy, and execution as a startup founder",
        ],
        tech: "AI, EdTech, Product Development, Startup Strategy",
    },
    {
        company: "TechSolid Development",
        duration: "SEP 2025 – DEC 2025",
        location: "Remote",
        role: "Python Intern",
        description:
            "Worked on backend development using modern Python frameworks, contributing to scalable applications and API-driven systems in a collaborative remote environment.",
        points: [
            "Developed RESTful APIs using Django and Flask for efficient data handling",
            "Managed backend logic, database integration, and performance optimization",
            "Collaborated with team members on real-world projects and production-level codebases",
        ],
        tech: "Python, Django, Flask, APIs, Databases",
    },
];

export default function ExperienceSection() {
    return (
        <section className="relative pt-32 pb-12 px-6 md:px-12 bg-[#f8fafc]">

            {/* BIG FADED TITLE */}
            <div className="absolute top-6 md:top-10 w-full flex justify-center pointer-events-none">
                <h2 className="text-[60px] md:text-[90px] font-bold text-slate-300 tracking-tight">
                    EXPERIENCE
                </h2>
            </div>

            <div className="max-w-6xl mx-auto relative z-10 mt-24 md:mt-32 space-y-28">

                {experiences.map((exp, idx) => (
                    <motion.div
                        key={idx}
                        className="grid md:grid-cols-[40%_60%] gap-12 items-start"
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        viewport={{ once: true }}
                    >

                        {/* LEFT SIDE */}
                        <div>
                            <h3 className="text-2xl md:text-3xl font-semibold text-[#0f172a]">
                                {exp.company}
                            </h3>

                            <div className="mt-3 text-xs md:text-sm text-slate-400 leading-relaxed">
                                <p>{exp.duration}</p>
                                <p>{exp.location}</p>
                            </div>
                        </div>

                        {/* RIGHT SIDE */}
                        <div>
                            <h4 className="text-lg font-semibold text-[#0f172a]">
                                {exp.role}
                            </h4>

                            <p className="mt-4 text-[15px] text-slate-900 leading-relaxed max-w-xl">
                                {exp.description}
                            </p>

                            {/* BULLETS */}
                            <ul className="mt-6 space-y-0">
                                {exp.points.map((point, i) => (
                                    <li
                                        key={i}
                                        className="flex text-[15px] text-slate-900"
                                    >
                                        <span className="mr-3 text-slate-900">▪</span>
                                        {point}
                                    </li>
                                ))}
                            </ul>

                            {/* TECHNOLOGIES LINE */}
                            <p className="mt-8 text-[14px] text-slate-900">
                                <span className="font-semibold">Technologies:</span> {exp.tech}
                            </p>
                        </div>

                    </motion.div>
                ))}
            </div>
        </section>
    );
}