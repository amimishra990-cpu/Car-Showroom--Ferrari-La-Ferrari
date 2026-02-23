'use client';

import { motion, useScroll } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const { scrollY } = useScroll();

    useEffect(() => {
        return scrollY.on('change', (latest) => {
            setIsScrolled(latest > 50);
        });
    }, [scrollY]);

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 px-8 py-6 transition-all duration-500 ${isScrolled
                ? 'bg-black/50 backdrop-blur-md border-b border-white/10'
                : 'bg-transparent border-transparent'
                }`}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className="max-w-[1800px] mx-auto flex justify-between items-center">
                {/* Left: Logo */}
                <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold tracking-wider font-orbitron text-white">
                        FERRARI <span className="text-[var(--ferrari-red)]">LAFERRARI</span>
                    </span>
                </div>

                {/* Right: CTA */}
                <button
                    className="relative px-6 py-2 overflow-hidden group border border-white/20 hover:border-[var(--ferrari-red)] transition-colors duration-300"
                >
                    <span className="absolute inset-0 w-full h-full bg-[var(--ferrari-red)]/0 group-hover:bg-[var(--ferrari-red)]/10 transition-all duration-300"></span>
                    <span className="font-rajdhani font-semibold tracking-widest text-sm uppercase text-white">
                        Inquire Now
                    </span>
                </button>
            </div>
        </motion.nav>
    );
}
