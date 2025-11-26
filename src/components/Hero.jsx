import React from 'react';
import { Activity, ChevronRight } from 'lucide-react';
import { HERO_STATS } from '../data/constants';
import OrbitVisual from './OrbitVisual';

const Hero = ({ handleSmoothScroll }) => {
    return (
        <section id="home" className="min-h-screen flex items-center pt-20 pb-20 px-6 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#4FF0C8] opacity-[0.03] rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#3D8CFF] opacity-[0.05] rounded-full blur-[100px] -z-10" />

            <div className="max-w-[1120px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">
                <div className="space-y-8 z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A1D26] border border-[#4FF0C8]/20 text-[#4FF0C8] text-xs font-medium tracking-wider uppercase">
                        <Activity className="w-3 h-3" />
                        Operations & Energy Retail
                    </div>

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                        Designing high-performance <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4FF0C8] to-[#3D8CFF]">fuel retail systems.</span>
                    </h1>

                    <p className="text-lg md:text-xl text-[#A0A4B8] max-w-lg leading-relaxed">
                        I operate multi-outlet territories like mini ecosystems — optimizing safety, throughput, and team performance using SOP-first, data-driven operations.
                    </p>

                    <div className="flex flex-wrap items-center gap-4">
                        <a
                            href="#experience"
                            onClick={(e) => handleSmoothScroll(e, '#experience')}
                            className="px-8 py-4 bg-[#4FF0C8] text-[#050509] font-bold rounded-full hover:bg-[#3adfb8] hover:scale-[1.02] transition-all duration-300 flex items-center gap-2 shadow-[0_0_20px_rgba(79,240,200,0.3)]"
                        >
                            View Experience <ChevronRight className="w-4 h-4" />
                        </a>
                        <a
                            href="#contact"
                            onClick={(e) => handleSmoothScroll(e, '#contact')}
                            className="px-8 py-4 bg-[#1A1D26] text-white font-medium rounded-full hover:bg-[#252A37] border border-white/5 transition-all duration-300"
                        >
                            Contact Me
                        </a>
                    </div>

                    {/* Hero Stats */}
                    <div className="grid grid-cols-3 gap-4 pt-8 border-t border-[#1A1D26]">
                        {HERO_STATS.map((stat, idx) => (
                            <div key={idx}>
                                <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
                                <div className="text-xs text-[#A0A4B8] font-medium uppercase tracking-wide">{stat.label}</div>
                                <div className="text-[10px] text-[#4FF0C8] mt-1">{stat.note}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="hidden md:block">
                    <OrbitVisual />
                </div>
            </div>
        </section>
    );
};

export default Hero;
