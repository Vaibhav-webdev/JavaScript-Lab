"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ArrowRight, Sparkles, Terminal, Users, Code, CheckCircle } from "lucide-react";

// Framer Motion Variants for Staggered Fade-in
const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const YELLOW = '#eab308'; // Custom Yellow (Tailwind Yellow-500)
const ORANGE = '#f97316'; // Custom Orange (Tailwind Orange-500)
const RED = '#ef4444';    // Custom Red (Tailwind Red-500)

export default function Hero() {
    const router = useRouter()

    return (
        <header id="home" className="relative w-full bg-[#060608] text-white overflow-hidden flex flex-col justify-center pt-10 lg:pt-18 pb-12 px-4 lg:px-0">
            {/* Background Ambient Glows for Performance (CSS instead of Heavy Images) */}
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-orange-900/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] bg-yellow-900/15 rounded-full blur-[150px] pointer-events-none" />

            <div className="lg:max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                {/* LEFT COLUMN: Content & CTA */}
                <div
                    className="lg:col-span-7 flex flex-col space-y-6 text-center lg:text-left"
                    initial="hidden"
                    animate="visible"
                    variants={staggerContainer}
                >
                    {/* Pill Badge */}
                    <div variants={fadeInUp} className="self-center lg:self-start">
                        <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium bg-orange-800/10 border border-orange-800/30 text-orange-400 backdrop-blur-sm shadow-inner">
                            <Sparkles className="w-4.5 h-4.5 text-orange-400 animate-pulse" />
                            Interactive • Hands-on • Real Projects
                        </span>
                    </div>

                    {/* Main Heading (SEO Optimized with H1) */}
                    <h1
                        variants={fadeInUp}
                        className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1]"
                    >
                        Build <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">Projects.</span> <br />
                        <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">Master JavaScript.</span>
                    </h1>

                    {/* Subtitle Description */}
                    <p
                        variants={fadeInUp}
                        className="text-zinc-400 text-lg sm:text-xl max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed"
                    >
                        No more tutorial hell. Drop the endless videos and dive straight into production-ready JavaScript projects. You’ll master core concepts like Promises, Event Loop, and Fetch APIs by writing clean, real-world code. With our zero-setup, in-browser IDE, you can build, test, and preview your vanilla JS and Node.js apps instantly.
                    </p>

                    {/* Action Buttons with Hover Effects */}
                    <motion.section
                        variants={fadeInUp}
                        className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2"
                    >
                        <button onClick={() => {
                            router.push("/learn")
                        }} className="group relative inline-flex cursor-pointer items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-500 hover:to-orange-500 transition-all duration-200 active:scale-[0.97] shadow-lg shadow-yellow-900/40 overflow-hidden">
                            Start Learning JavaScript
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
                        </button>

                        <button onClick={() => {
                            router.push('/interview')
                        }} className="inline-flex cursor-pointer items-center justify-center px-6 py-3.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/80 font-semibold text-zinc-300 transition-all duration-200 active:scale-[0.98]">
                            Try Mock Interview
                        </button>
                    </motion.section>
                </div>
                <div
                    aria-hidden="true"
                    className="relative w-[400px] h-[400px] flex items-center justify-center select-none pointer-events-none"
                >
                    {/* 🔥 Next.js/JSX Build Error को रोकने के लिए dangerouslySetInnerHTML का उपयोग */}
                    <style dangerouslySetInnerHTML={{
                        __html: `
          @keyframes orbitRotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .animate-orbit-1 {
            animation: orbitRotate 25s linear infinite;
            transform-origin: center;
          }
          .animate-orbit-2 {
            animation: orbitRotate 35s linear infinite reverse;
            transform-origin: center;
          }
          .animate-orbit-3 {
            animation: orbitRotate 45s linear infinite;
            transform-origin: center;
          }
          /* इलेक्ट्रॉन्स के लिए ग्लो इफेक्ट */
          .electron-glow {
            filter: drop-shadow(0px 0px 5px var(--glow-color, #ff7300));
          }
        `
                    }} />

                    {/* Orbit 1 (Orange) */}
                    <svg
                        className="absolute inset-0 w-full h-full animate-orbit-1"
                        viewBox="0 0 120 120"
                    >
                        <ellipse
                            cx="60"
                            cy="60"
                            rx="54"
                            ry="20"
                            fill="none"
                            stroke="#FF7300"
                            strokeOpacity={0.55}
                            strokeWidth={1.5}
                        />
                        <circle
                            cx="114"
                            cy="60"
                            r="3"
                            fill="#FF7300"
                            className="electron-glow"
                            style={{ '--glow-color': '#FF7300' }}
                        />
                    </svg>

                    {/* Orbit 2 (Red) */}
                    <svg
                        className="absolute inset-0 w-full h-full animate-orbit-2"
                        viewBox="0 0 120 120"
                    >
                        <g transform="rotate(60 60 60)">
                            <ellipse
                                cx="60"
                                cy="60"
                                rx="54"
                                ry="20"
                                fill="none"
                                stroke="#FF0055"
                                strokeOpacity={0.45}
                                strokeWidth={1.5}
                            />
                            <circle
                                cx="114"
                                cy="60"
                                r="3"
                                fill="#FF0055"
                                className="electron-glow"
                                style={{ '--glow-color': '#FF0055' }}
                            />
                        </g>
                    </svg>

                    {/* Orbit 3 (Orange) */}
                    <svg
                        className="absolute inset-0 w-full h-full animate-orbit-3"
                        viewBox="0 0 120 120"
                    >
                        <g transform="rotate(-60 60 60)">
                            <ellipse
                                cx="60"
                                cy="60"
                                rx="54"
                                ry="20"
                                fill="none"
                                stroke="#FF7300"
                                strokeOpacity={0.45}
                                strokeWidth={1.5}
                            />
                            <circle
                                cx="114"
                                cy="60"
                                r="3"
                                fill="#FF7300"
                                className="electron-glow"
                                style={{ '--glow-color': '#FF7300' }}
                            />
                        </g>
                    </svg>

                    {/* Nucleus - Central Core (Yellow/Orange Glow) */}
                    <svg
                        className="absolute inset-0 w-full h-full z-10"
                        viewBox="0 0 120 120"
                    >
                        {/* बाहरी न्यूक्लियस ग्लो के साथ */}
                        <circle cx="60" cy="60" r="7" fill="#FFCC00" filter="drop-shadow(0px 0px 8px #FFCC00)" />
                        {/* अंदर का छोटा कोर */}
                        <circle cx="60" cy="60" r="3" fill="#FF7300" />
                    </svg>
                </div>
            </div>

            {/* STATS SECTION (Bottom Grid with Scroll-triggered Fade-in) */}
            <motion.article
                className="max-w-6xl mx-auto w-full grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-20"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={staggerContainer}
            >
                {[
                    // 1. हर ऑब्जेक्ट में एक यूनिक 'borderColor' क्लास जोड़ दी है 🔥
                    { icon: Terminal, metric: "30+", label: "JS MINI-PROJECTS", desc: "Build from scratch", color: "#f97316", borderColor: "border-l-orange-400" },
                    { icon: Code, metric: "150+", label: "JS CHALLENGES", desc: "Master loops to logic", color: "#3b82f6", borderColor: "border-l-blue-400" },
                    { icon: Users, metric: "50K+", label: "HAPPY DEVELOPERS", desc: "Coding zero to hero", color: "#f87171", borderColor: "border-l-red-400" },
                    { icon: CheckCircle, metric: "0", label: "FRAMEWORK REQUIRED", desc: "Pure Vanilla JS focus", color: "#10b981", borderColor: "border-l-emerald-400" }
                ].map((stat, idx) => (
                    <motion.span
                        key={idx}
                        variants={fadeInUp}
                        className={`group p-5 rounded-2xl bg-zinc-900/40 border border-zinc-900 border-l-4 ${stat.borderColor} hover:border-t-zinc-800/80 hover:border-r-zinc-800/80 hover:border-b-zinc-800/80 hover:bg-zinc-900/70 transition-all duration-300 backdrop-blur-sm`}
                    >
                        <div className="flex items-center gap-3 mb-2">
                            <stat.icon color={stat.color} className="w-5 h-5 text-zinc-500 group-hover:text-purple-400 transition-colors duration-300" />
                            <span className="text-2xl sm:text-3xl font-bold font-mono tracking-tight text-white">{stat.metric}</span>
                        </div>
                        <div className="text-[10px] font-bold tracking-wider text-zinc-500 group-hover:text-zinc-400 transition-colors mb-0.5">{stat.label}</div>
                        <div className="text-xs sm:text-sm text-zinc-400">{stat.desc}</div>
                    </motion.span>
                ))}
            </motion.article>
        </header>
    );
}