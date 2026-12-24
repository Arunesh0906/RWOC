// @ts-nocheck
"use client"

import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, Code2, Trophy, Users, X, Zap } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { createPortal } from "react-dom"

interface HeroExpandableCTAProps {
    buttonText?: string
    eventSlug?: string
}

export default function HeroExpandableCTA({
    buttonText = "Start Your Journey",
    eventSlug = "rwoc-2026"
}: HeroExpandableCTAProps) {
    const [isExpanded, setIsExpanded] = useState(false)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    const handleExpand = () => setIsExpanded(true)
    const handleClose = () => setIsExpanded(false)

    // Lock body and html scroll when modal is open
    useEffect(() => {
        if (isExpanded) {
            const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
            document.body.style.overflow = "hidden";
            document.documentElement.style.overflow = "hidden";
            document.body.style.paddingRight = `${scrollBarWidth}px`;
        } else {
            document.body.style.overflow = "unset";
            document.documentElement.style.overflow = "unset";
            document.body.style.paddingRight = "0px";
        }
        return () => {
            document.body.style.overflow = "unset";
            document.documentElement.style.overflow = "unset";
            document.body.style.paddingRight = "0px";
        };
    }, [isExpanded])

    const modalContent = (
        <AnimatePresence>
            {isExpanded && (
                <div className="fixed inset-0 z-[100000] flex items-center justify-center bg-slate-950/20 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="relative flex h-full w-full overflow-hidden bg-[#0a0a0a] sm:h-[90vh] sm:w-[90vw] sm:max-w-7xl sm:rounded-md border border-white/10"
                    >
                        {/* Flat Dark Background */}
                        <div className="absolute inset-0 bg-[#0a0a0a]" />

                        {/* Close Button */}
                        <button
                            onClick={handleClose}
                            className="absolute right-4 top-4 sm:right-8 sm:top-8 z-[110] flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20"
                        >
                            <X className="h-5 w-5" />
                        </button>

                        {/* Modal Content */}
                        <div className="relative z-10 flex flex-col lg:flex-row h-full w-full overflow-y-auto lg:overflow-hidden">
                            {/* Left Side: Info & Features */}
                            <div className="flex-1 flex flex-col justify-center p-8 sm:p-12 lg:p-16 gap-8 text-white">
                                <div className="space-y-4">
                                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight">
                                        Ready to <span className="text-red-400">Code?</span>
                                    </h2>
                                    <p className="text-gray-300 text-lg max-w-md">
                                        Join 500+ developers competing in MMMUT's premier open-source program.
                                    </p>
                                </div>

                                <div className="space-y-5">
                                    <div>
                                        <h3 className="font-semibold text-lg text-white">Real Projects</h3>
                                        <p className="text-neutral-400 text-sm leading-relaxed mt-1">
                                            Contribute to production-ready open source repositories.
                                        </p>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg text-white">Team Competition</h3>
                                        <p className="text-neutral-400 text-sm leading-relaxed mt-1">
                                            Form teams and collaborate with peers from across the country.
                                        </p>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg text-white">Win Prizes</h3>
                                        <p className="text-neutral-400 text-sm leading-relaxed mt-1">
                                            ₹50K+ prize pool, certificates, and exclusive opportunities.
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-auto pt-8 border-t border-white/10 hidden sm:block">
                                    <figure>
                                        <blockquote className="text-xl font-medium leading-relaxed mb-6 text-gray-200">
                                            "RWOC helped me land my first open source contribution and boosted my confidence as a developer!"
                                        </blockquote>
                                        <figcaption className="flex items-center gap-4">
                                            <div className="h-12 w-12 rounded-full bg-red-600 flex items-center justify-center text-lg font-bold text-white">
                                                PS
                                            </div>
                                            <div>
                                                <div className="font-semibold text-white">Pranshul Sharma</div>
                                                <div className="text-sm text-gray-400">RWOC '25 Winner</div>
                                            </div>
                                        </figcaption>
                                    </figure>
                                </div>
                            </div>

                            {/* Right Side: Action Panel */}
                            <div className="flex-1 flex items-center justify-center p-4 sm:p-12 lg:p-16 bg-black/30 backdrop-blur-sm">
                                <div className="w-full max-w-md bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-md p-6 sm:p-8 shadow-2xl">
                                    <div className="flex flex-col items-center justify-center text-center space-y-6">
                                        <div>
                                            <h3 className="text-2xl font-bold text-white mb-2">Join RWOC 2026</h3>
                                            <p className="text-neutral-400">Register your team and start your journey.</p>
                                        </div>

                                        <div className="flex flex-col space-y-3 pt-4 w-full">
                                            <Link href={`/events/${eventSlug}/register`} className="block w-full">
                                                <button className="w-full flex items-center justify-center gap-2 px-8 py-3.5 rounded-sm bg-red-600 hover:bg-red-500 text-white font-semibold transition-colors text-base">
                                                    Register Team
                                                    <ArrowRight className="w-4 h-4" />
                                                </button>
                                            </Link>

                                            <Link href={`/events/${eventSlug}/login`} className="block w-full">
                                                <button className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-sm bg-white/5 border border-red-400/20 text-white font-semibold hover:bg-white/10 transition-all">
                                                    Already registered? Login
                                                </button>
                                            </Link>
                                        </div>

                                        <p className="text-xs text-center text-gray-500 mt-4">
                                            By registering, you agree to our Terms of Service.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )

    return (
        <>
            {/* CTA Button remains in layout flow */}
            {!isExpanded && (
                <motion.div className="inline-block relative">
                    <motion.button
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        onClick={handleExpand}
                        className="relative flex items-center gap-2 h-12 px-7 py-3 text-base font-semibold text-white bg-red-600 hover:bg-red-500 rounded-sm transition-colors"
                    >
                        {buttonText}
                        <ArrowRight className="w-4 h-4" />
                    </motion.button>
                </motion.div>
            )}

            {/* Modal gets Portalled to Body */}
            {mounted && createPortal(modalContent, document.body)}
        </>
    )
}
