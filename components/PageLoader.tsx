"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PageLoader() {
    const startFrom = useRef(10); // fixed SSR-safe default
    const [count, setCount] = useState(10);
    const [phase, setPhase] = useState<"counting" | "paused" | "splitting" | "done">("counting");
    const rafRef = useRef<number | null>(null);

    // --- Lock scroll while loader is active ---
    useEffect(() => {
        document.body.style.overflow = "hidden";
        // Pick random start only on client (avoids SSR hydration mismatch)
        const random = [10, 20, 30][Math.floor(Math.random() * 3)];
        startFrom.current = random;
        setCount(random);
        return () => {
            document.body.style.overflow = "";
        };
    }, []);

    // --- Counter: eased over ~0.9s ---
    useEffect(() => {
        const duration = 900; // ms
        const startTime = performance.now();

        const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic: fast start, slows near 100
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.round(startFrom.current + eased * (100 - startFrom.current));
            setCount(value);

            if (progress < 1) {
                rafRef.current = requestAnimationFrame(tick);
            } else {
                // Pause at 100 then split
                setPhase("paused");
                setTimeout(() => setPhase("splitting"), 150);
                setTimeout(() => setPhase("done"), 150 + 650);
            }
        };

        rafRef.current = requestAnimationFrame(tick);
        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, []);

    // Unlock scroll once done
    useEffect(() => {
        if (phase === "done") {
            document.body.style.overflow = "";
        }
    }, [phase]);

    if (phase === "done") return null;

    return (
        <AnimatePresence>
            <div
                className="fixed inset-0 z-[9999] pointer-events-none"
                style={{ isolation: "isolate" }}
            >
                {/* ── Grain / Noise Overlay ── */}
                <div
                    className="absolute inset-0 z-10 opacity-[0.06] pointer-events-none"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
                        backgroundRepeat: "repeat",
                        backgroundSize: "128px 128px",
                    }}
                />

                {/* ── TOP HALF ── */}
                <motion.div
                    className="absolute top-0 left-0 right-0 h-1/2 bg-black z-20 origin-top"
                    animate={
                        phase === "splitting"
                            ? { y: "-100%", scaleY: [1, 1.02, 1], transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }
                            : {}
                    }
                />

                {/* ── BOTTOM HALF ── */}
                <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1/2 bg-black z-20 origin-bottom"
                    animate={
                        phase === "splitting"
                            ? { y: "100%", scaleY: [1, 1.02, 1], transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }
                            : {}
                    }
                />

                {/* ── Counter ── */}
                <motion.div
                    className="fixed bottom-4 sm:bottom-6 md:bottom-10 right-4 sm:right-6 md:right-10 z-30 pointer-events-none select-none"
                    animate={
                        phase === "splitting"
                            ? { opacity: 0, transition: { duration: 0.3 } }
                            : { opacity: 1 }
                    }
                >
                    <span
                        style={{
                            fontFamily: "'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif",
                            fontSize: "clamp(72px, 12vw, 128px)",
                            fontWeight: 700,
                            color: "#ffffff",
                            lineHeight: 1,
                            letterSpacing: "-0.04em",
                            display: "block",
                        }}
                    >
                        {count}
                    </span>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
