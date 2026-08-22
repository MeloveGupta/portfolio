"use client";

import { useState } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ExpandableExperienceItemProps {
    title: string;
    role: string;
    location?: string;
    children: React.ReactNode;
    link?: string;
    logo?: string;
}

export function ExpandableExperienceItem({ title, role, location, children, link, logo }: ExpandableExperienceItemProps) {
    const [open, setOpen] = useState(false);

    return (
        <motion.div
            className="group cursor-pointer py-5 select-none"
            onClick={() => setOpen((v) => !v)}
            whileTap={{ scale: 0.995 }}
            transition={{ duration: 0.15 }}
        >
            {/* Row 1: logo + company name + link | chevron */}
            <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    {logo && (
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-md transition-transform duration-200 group-hover:scale-105">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={logo}
                                alt={`${title} logo`}
                                className="h-full w-full object-contain"
                                loading="lazy"
                            />
                        </span>
                    )}
                    <span className="font-medium text-black dark:text-white group-hover:text-black/80 dark:group-hover:text-white/80 transition-colors">{title}</span>
                    {link && (
                        <a
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-sm text-gray-400 dark:text-gray-500 underline underline-offset-2 hover:text-black dark:hover:text-white transition-colors"
                        >
                            link
                        </a>
                    )}
                </div>
                <motion.div
                    animate={{ rotate: open ? 180 : 0 }}
                    transition={{ type: "spring", duration: 0.35, bounce: 0 }}
                >
                    <ChevronDown className="h-3.5 w-3.5 shrink-0 text-gray-300 dark:text-gray-600 group-hover:text-black dark:group-hover:text-white transition-colors" />
                </motion.div>
            </div>

            {/* Row 2: role | location */}
            <div className="mt-1.5 flex items-center justify-between gap-4 pl-10">
                <span className="text-sm text-gray-400 dark:text-gray-500">{role}</span>
                {location && (
                    <span className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500 shrink-0">
                        <MapPin className="h-3 w-3" />
                        {location}
                    </span>
                )}
            </div>

            {/* Expandable body */}
            <div className="relative mt-3 max-w-none">
                <motion.div
                    initial={false}
                    animate={{
                        height: open ? "auto" : "2.8rem",
                    }}
                    transition={{ type: "spring", duration: 0.45, bounce: 0 }}
                    className="overflow-hidden text-sm leading-relaxed text-gray-500 dark:text-gray-400"
                >
                    {children}
                </motion.div>
                <AnimatePresence>
                    {!open && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="pointer-events-none absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-white dark:from-black to-transparent"
                        />
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}
