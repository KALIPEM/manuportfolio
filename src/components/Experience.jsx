import React, { useState, useEffect, useRef } from 'react';
import { Briefcase, Users, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../data/constants';
import SectionHeading from './ui/SectionHeading';
import Card from './ui/Card';
import Pill from './ui/Pill';

const Experience = () => {
    const [scrollProgress, setScrollProgress] = useState(0);
    const experienceRef = useRef(null);

    useEffect(() => {
        let animationFrameId;

        const handleScroll = () => {
            if (experienceRef.current) {
                const rect = experienceRef.current.getBoundingClientRect();
                const height = rect.height;
                const windowHeight = window.innerHeight;

                // Calculate progress: 0 when section top hits viewport top, 1 when section bottom hits viewport bottom
                let progress = -rect.top / (height - windowHeight);

                // Clamp value
                progress = Math.max(0, Math.min(1, progress));

                // Use requestAnimationFrame to throttle updates
                if (animationFrameId) {
                    cancelAnimationFrame(animationFrameId);
                }

                animationFrameId = requestAnimationFrame(() => {
                    setScrollProgress(progress);
                });
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Init check
        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
            }
        };
    }, []);

    return (
        <section id="experience" ref={experienceRef} className="relative">

            {/* Desktop Sticky Scroll Version */}
            <div className="hidden md:block h-[400vh]">
                <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden px-6">
                    {/* Adjusted Grid: Columns brought closer, Timeline aligned right of left column */}
                    <div className="max-w-[1280px] mx-auto w-full grid grid-cols-2 gap-16">

                        {/* Left Column: Tracker & Title - Aligned Right */}
                        <div className="relative flex flex-col justify-center items-end text-right pr-12">
                            <div className="mb-12">
                                <h2 className="text-4xl font-bold text-white mb-4 tracking-tight font-display">
                                    Professional<br />Experience.
                                </h2>
                                <p className="text-[#A0A4B8] text-lg leading-relaxed">
                                    A journey across operations,<br />startups, and AI-driven systems.
                                </p>
                            </div>

                            {/* Vertical Tracker Line - Positioned on the right edge of this column */}
                            <div className="relative w-[2px] h-[400px] bg-[#1A1D26] mr-0">
                                {/* Progress Fill */}
                                <div
                                    className="absolute top-0 left-0 w-full bg-[#4FF0C8] shadow-[0_0_10px_rgba(79,240,200,0.5)] transition-all duration-100 ease-linear"
                                    style={{ height: `${scrollProgress * 100}%` }}
                                />

                                {/* Milestones (Years) */}
                                {EXPERIENCE.map((job, idx) => {
                                    const topPos = 10 + (idx * 35);
                                    const isPassed = scrollProgress * 100 > topPos;
                                    const isCurrent = scrollProgress * 100 > topPos && scrollProgress * 100 < (topPos + 35);

                                    return (
                                        <div
                                            key={idx}
                                            // flex-row-reverse to put Year on the left of the Dot (so it doesn't overlap cards)
                                            className={`absolute right-[-5px] flex flex-row-reverse items-center gap-6 transition-all duration-500 ${isPassed || isCurrent ? 'opacity-100 translate-x-0' : 'opacity-30 translate-x-[-10px]'}`}
                                            style={{ top: `${topPos}%` }}
                                        >
                                            {/* Dot */}
                                            <div className={`w-3 h-3 rounded-full border-2 transition-colors duration-300 ${isPassed ? 'bg-[#4FF0C8] border-[#4FF0C8]' : 'bg-[#050509] border-[#A0A4B8]'}`} />

                                            {/* Year Label */}
                                            <span className={`text-xl font-mono font-bold whitespace-nowrap ${isPassed ? 'text-[#4FF0C8]' : 'text-[#A0A4B8]'}`}>
                                                {job.period.split('–')[0].trim()}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Right Column: Stacked Cards - Directly next to the timeline due to tighter gap */}
                        <div className="relative h-[500px] flex items-center">
                            {EXPERIENCE.map((job, idx) => {
                                const thresholds = {
                                    0: { start: 0, end: 0.35 },
                                    1: { start: 0.35, end: 0.70 },
                                    2: { start: 0.70, end: 1.0 }
                                };

                                const { start, end } = thresholds[idx] || { start: 0, end: 0 };
                                const isActive = scrollProgress >= start && scrollProgress < end;
                                const isPast = scrollProgress >= end;

                                let transformStyle = "translate-y-20 opacity-0 scale-95"; // Default hidden (below)
                                if (isActive) transformStyle = "translate-y-0 opacity-100 scale-100"; // Active
                                if (isPast) transformStyle = "-translate-y-20 opacity-0 scale-95"; // Past (above)

                                return (
                                    <div
                                        key={idx}
                                        className={`absolute inset-0 w-full transition-all duration-700 ease-out ${transformStyle}`}
                                    >
                                        <div className="bg-[#0C0F16] border border-[#1A1D26] rounded-[24px] p-10 h-full flex flex-col justify-between shadow-2xl shadow-[#000000]/50">
                                            <div>
                                                <div className="flex justify-between items-start mb-6">
                                                    <div>
                                                        <h3 className="text-2xl font-bold text-white mb-2">{job.role}</h3>
                                                        <span className="text-[#4FF0C8] font-medium text-lg">@ {job.company}</span>
                                                    </div>
                                                    <div className="w-12 h-12 bg-[#1A1D26] rounded-full flex items-center justify-center text-[#4FF0C8]">
                                                        <Briefcase className="w-5 h-5" />
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-6 text-sm text-[#A0A4B8] mb-8 font-mono">
                                                    <span className="flex items-center gap-2"><Users className="w-4 h-4" /> {job.period}</span>
                                                    <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {job.location}</span>
                                                </div>

                                                <ul className="space-y-4">
                                                    {job.highlights.slice(0, 4).map((highlight, hIdx) => (
                                                        <li key={hIdx} className="flex items-start gap-3 text-[#D1D5DB]">
                                                            <div className="min-w-[6px] h-[6px] bg-[#4FF0C8] rounded-full mt-2" />
                                                            <span className="text-base leading-relaxed">{highlight}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <div className="flex flex-wrap gap-2 pt-6 border-t border-[#1A1D26]">
                                                {job.tags.map(tag => <Pill key={tag} text={tag} />)}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Standard Version */}
            <div className="md:hidden py-24 px-6">
                <div className="max-w-[900px] mx-auto">
                    <SectionHeading subtitle="A journey across operations, startups, and AI-driven systems.">
                        Professional Experience
                    </SectionHeading>

                    <div className="space-y-12 relative">
                        <div className="absolute left-[19px] top-2 bottom-0 w-[2px] bg-[#1A1D26]" />

                        {EXPERIENCE.map((job, idx) => (
                            <div key={idx} className="relative pl-12 group">
                                <div className="absolute left-0 top-0 w-10 h-10 bg-[#050509] border-2 border-[#1A1D26] rounded-full flex items-center justify-center z-10">
                                    <div className="w-3 h-3 bg-[#4FF0C8] rounded-full" />
                                </div>

                                <div className="flex flex-col gap-1 mb-4">
                                    <h3 className="text-xl font-bold text-white leading-tight">{job.role}</h3>
                                    <span className="text-[#4FF0C8] font-medium text-sm">@ {job.company}</span>
                                </div>

                                <div className="flex flex-wrap items-center gap-3 text-xs text-[#A0A4B8] mb-4 font-mono">
                                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {job.period}</span>
                                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {job.location}</span>
                                </div>

                                <Card className="mb-4 p-6">
                                    <ul className="space-y-3 mb-6">
                                        {job.highlights.map((highlight, hIdx) => (
                                            <li key={hIdx} className="flex items-start gap-3 text-[#D1D5DB]">
                                                <div className="min-w-[5px] h-[5px] bg-[#4FF0C8] rounded-full mt-2" />
                                                <span className="text-sm leading-relaxed">{highlight}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="flex flex-wrap gap-2">
                                        {job.tags.map(tag => <Pill key={tag} text={tag} />)}
                                    </div>
                                </Card>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
