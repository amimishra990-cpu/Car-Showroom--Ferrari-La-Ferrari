export default function Features() {
    return (
        <section className="py-24 bg-[var(--carbon-gray)] relative overflow-hidden">
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[var(--ferrari-red)]/5 skew-x-12 transform origin-top-right"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h3 className="text-4xl font-orbitron font-bold text-white mb-8">
                            ACTIVE <span className="text-[var(--ferrari-red)]">AERODYNAMICS</span>
                        </h3>
                        <p className="text-xl text-gray-300 font-rajdhani leading-relaxed mb-6">
                            The LaFerrari is the first car in Ferrari history to be powered by the HY-KERS system. The ICE represents the pinnacle of engine research and development, with a 6262 cc V12 that punches out 800 CV and revs to a maximum of 9,250 rpm.
                        </p>
                        <p className="text-xl text-gray-300 font-rajdhani leading-relaxed">
                            Aerodynamic elements including diffusers, guide vanes, and the active rear spoiler work in unison to generate massive downforce without compromising the drag coefficient.
                        </p>
                    </div>
                    <div className="h-96 w-full bg-black/50 border border-[var(--carbon-light)] flex items-center justify-center relative overflow-hidden group">
                        {/* Placeholder for feature image/content */}
                        <div className="absolute inset-0 bg-[url('/images/feature-aero.jpg')] bg-cover bg-center opacity-50 group-hover:opacity-70 transition-opacity duration-500"></div>
                        <span className="font-orbitron text-2xl text-white/50 z-10 uppercase tracking-[0.5em] border border-white/20 px-4 py-2">Restricted Access</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
