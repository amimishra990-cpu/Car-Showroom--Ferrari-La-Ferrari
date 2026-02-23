export default function Footer() {
    return (
        <footer className="py-12 bg-black text-white border-t border-[var(--ferrari-red)]">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
                <div>
                    <span className="text-2xl font-bold tracking-wider font-orbitron text-white">
                        FERRARI <span className="text-[var(--ferrari-red)]">LAFERRARI</span>
                    </span>
                    <p className="text-gray-500 font-rajdhani mt-2">The impossible made real.</p>
                </div>
                <div className="flex gap-8 text-sm font-orbitron tracking-widest text-gray-400">
                    <a href="#" className="hover:text-[var(--ferrari-red)] transition-colors">CONFIGURATOR</a>
                    <a href="#" className="hover:text-[var(--ferrari-red)] transition-colors">DEALERS</a>
                    <a href="#" className="hover:text-[var(--ferrari-red)] transition-colors">CONTACT</a>
                </div>
                <div className="text-xs text-gray-600 font-rajdhani">
                    &copy; {new Date().getFullYear()} Ferrari S.p.A. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
