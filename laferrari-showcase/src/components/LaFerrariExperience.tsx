'use client';

import { motion, MotionValue, useTransform } from 'framer-motion';
import { carData } from '@/data/carData';

interface LaFerrariExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function LaFerrariExperience({ scrollYProgress }: LaFerrariExperienceProps) {
    // Phase 1: HERO (0 - 33%)
    const heroOpacity = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);
    const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

    // Phase 2: DESIGN (33% - 66%)
    const designOpacity = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [0, 1, 1, 0]);
    const designY = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [50, 0, 0, -50]);

    // Phase 3: ENGINE (66% - 100%)
    const engineOpacity = useTransform(scrollYProgress, [0.65, 0.75, 1], [0, 1, 1]);
    const engineY = useTransform(scrollYProgress, [0.65, 0.75], [50, 0]);

    return (
        <div className="absolute inset-0 w-full h-full pointer-events-none z-10 flex flex-col justify-center">

            {/* Phase 1: HERO */}
            <motion.div
                style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
                className="absolute inset-0 flex flex-col items-center justify-center text-center p-6"
            >
                <h1 className="text-6xl md:text-9xl font-bold font-orbitron tracking-tighter text-white mb-4">
                    FERRARI <span className="text-[var(--ferrari-red)]">LAFERRARI</span>
                </h1>
                <h2 className="text-xl md:text-3xl font-orbitron tracking-[0.2em] text-gray-300 mb-8 uppercase">
                    The Hybrid Hypercar Revolution
                </h2>
                <div className="text-[var(--ferrari-gold)] font-rajdhani text-2xl md:text-4xl font-semibold mb-12">
                    {carData.price}
                </div>
                <button className="pointer-events-auto bg-[var(--ferrari-red)] text-white font-orbitron lg:text-lg px-8 py-3 clip-path-slant hover:bg-[var(--ferrari-dark-red)] transition-colors duration-300">
                    INQUIRE NOW
                </button>
            </motion.div>

            {/* Phase 2: DESIGN */}
            <motion.div
                style={{ opacity: designOpacity, y: designY }}
                className="absolute inset-0 flex items-center justify-start p-12 md:p-24"
            >
                <div className="max-w-xl border-l-4 border-[var(--ferrari-red)] pl-8 bg-black/40 backdrop-blur-sm p-6 rounded-r-xl">
                    <h3 className="text-4xl md:text-6xl font-orbitron font-bold text-white mb-6">
                        DESIGN
                    </h3>
                    <p className="text-lg md:text-xl font-rajdhani text-gray-200 leading-relaxed mb-6">
                        The LaFerrari is sculpted for absolute aerodynamic efficiency. Its carbon fiber monocoque, active aero systems, and Formula 1-derived engineering create a machine where form and function merge into pure performance.
                    </p>
                    <div className="h-1 w-24 bg-[var(--ferrari-red)] shadow-[0_0_10px_var(--ferrari-red)]"></div>
                </div>
            </motion.div>

            {/* Phase 3: ENGINE */}
            <motion.div
                style={{ opacity: engineOpacity, y: engineY }}
                className="absolute inset-0 flex items-center justify-end p-12 md:p-24"
            >
                <div className="max-w-lg text-right">
                    <h3 className="text-4xl md:text-6xl font-orbitron font-bold text-white mb-8">
                        HYBRID V12 <span className="text-[var(--ferrari-red)]">POWERTRAIN</span>
                    </h3>

                    <div className="space-y-6 font-rajdhani">
                        <SpecRow label="Engine" value={carData.specs.engine} />
                        <SpecRow label="Power" value={carData.specs.power} />
                        <SpecRow label="0–100 km/h" value={carData.specs.zeroTo100} />
                        <SpecRow label="Top Speed" value={carData.specs.topSpeed} />
                        <SpecRow label="Transmission" value={carData.specs.transmission} />
                        <SpecRow label="Material" value={carData.specs.material} />
                    </div>
                </div>
            </motion.div>

            {/* Global Progress Indicator */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-32 h-1 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                    style={{ scaleX: scrollYProgress }}
                    className="h-full bg-[var(--ferrari-red)] origin-left"
                />
            </div>
        </div>
    );
}

function SpecRow({ label, value }: { label: string, value: string }) {
    return (
        <div className="border-b border-gray-800 pb-2">
            <div className="text-sm text-[var(--ferrari-red)] uppercase tracking-wider mb-1">{label}</div>
            <div className="text-2xl text-white font-semibold">{value}</div>
        </div>
    );
}
