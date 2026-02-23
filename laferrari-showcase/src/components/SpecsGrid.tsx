export default function SpecsGrid() {
    const specs = [
        { label: "Total Displacement", value: "6262 cc" },
        { label: "Maximum Power", value: "963 CV" },
        { label: "Max Torque", value: ">900 Nm" },
        { label: "Max Speed", value: ">350 km/h" },
        { label: "0-100 km/h", value: "<3.0 sec" },
        { label: "0-200 km/h", value: "<7.0 sec" },
        { label: "CO2 Emissions", value: "330 g/km" },
        { label: "Dry Weight", value: "1255 kg" },
    ];

    return (
        <section className="py-24 bg-[var(--ferrari-black)] border-t border-[var(--carbon-light)]">
            <div className="max-w-7xl mx-auto px-6">
                <h3 className="text-4xl font-orbitron font-bold text-white mb-16 text-center">
                    TECHNICAL <span className="text-[var(--ferrari-red)]">SPECIFICATIONS</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {specs.map((spec, index) => (
                        <div key={index} className="p-6 border border-[var(--carbon-light)] hover:border-[var(--ferrari-red)] transition-colors duration-300 group bg-white/5 backdrop-blur-sm">
                            <div className="text-[var(--ferrari-red)] text-sm font-rajdhani uppercase tracking-wider mb-2">{spec.label}</div>
                            <div className="text-2xl text-white font-orbitron group-hover:scale-105 transition-transform origin-left">{spec.value}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
