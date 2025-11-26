import React from 'react';
import { COMPETENCIES } from '../data/constants';
import SectionHeading from './ui/SectionHeading';
import Card from './ui/Card';

const Competencies = () => {
    return (
        <section id="core-competencies" className="py-20 bg-[#080A10] border-y border-[#1A1D26] min-h-screen flex flex-col justify-center">
            <div className="max-w-[1120px] mx-auto px-6 w-full">
                <SectionHeading subtitle="My toolkit for managing complex operational environments.">
                    Core Competencies
                </SectionHeading>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {COMPETENCIES.map((comp, idx) => (
                        <Card key={idx} className="flex flex-col gap-4 group">
                            <div className="w-12 h-12 bg-[#1A1D26] rounded-2xl flex items-center justify-center text-[#4FF0C8] group-hover:bg-[#4FF0C8] group-hover:text-[#050509] transition-colors duration-300">
                                {comp.icon}
                            </div>
                            <h3 className="text-xl font-semibold">{comp.title}</h3>
                            <p className="text-[#A0A4B8] text-sm leading-relaxed">{comp.desc}</p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Competencies;
