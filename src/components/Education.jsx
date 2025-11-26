import React from 'react';
import { BookOpen, Cpu } from 'lucide-react';
import { EDUCATION } from '../data/constants';
import Card from './ui/Card';

const Education = () => {
    return (
        <section id="education" className="py-24 px-6 min-h-screen flex flex-col justify-center">
            <div className="max-w-[1120px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 w-full">

                {/* Education Column */}
                <div>
                    <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                        <BookOpen className="text-[#4FF0C8]" /> Education
                    </h2>
                    <div className="space-y-6">
                        {EDUCATION.map((edu, idx) => (
                            <div key={idx} className="border-l-2 border-[#1A1D26] pl-6 hover:border-[#4FF0C8] transition-colors duration-300">
                                <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                                <p className="text-[#A0A4B8] mb-2">{edu.institution}</p>
                                <p className="text-sm text-[#4FF0C8] mb-3">{edu.period}</p>
                                <p className="text-sm text-[#71768A] italic">{edu.details}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Publications & Extras Column */}
                <div className="space-y-12">
                    <div>
                        <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                            <Cpu className="text-[#3D8CFF]" /> Publications
                        </h2>
                        <Card>
                            <h4 className="font-bold text-lg mb-2">Computational EEG Analysis during Gait Phases</h4>
                            <p className="text-[#A0A4B8] text-sm mb-2">Published in Elsevier – Procedia Computer Science, 2020</p>
                            <p className="text-sm text-[#D1D5DB]">Investigated EEG patterns during various gait phases, contributing to neural dynamics research.</p>
                        </Card>
                    </div>

                    <div>
                        <h2 className="text-3xl font-bold mb-8">Languages</h2>
                        <div className="flex flex-wrap gap-3">
                            {['English', 'Malayalam', 'Hindi', 'Tamil'].map(lang => (
                                <span key={lang} className="px-4 py-2 bg-[#1A1D26] rounded-lg text-sm text-[#A0A4B8]">{lang}</span>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Education;
