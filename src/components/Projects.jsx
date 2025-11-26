import React from 'react';
import { Layers } from 'lucide-react';
import { PROJECTS } from '../data/constants';
import SectionHeading from './ui/SectionHeading';
import Card from './ui/Card';

const Projects = () => {
    return (
        <section id="projects" className="py-24 px-6 bg-[#080A10] border-t border-[#1A1D26] min-h-screen flex flex-col justify-center">
            <div className="max-w-[1120px] mx-auto w-full">
                <SectionHeading subtitle="Selected initiatives in systems architecture and operations.">
                    Key Projects
                </SectionHeading>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {PROJECTS.map((project, idx) => (
                        <Card key={idx} className="flex flex-col h-full">
                            <div className="mb-4">
                                <Layers className="w-8 h-8 text-[#3D8CFF] mb-4" />
                                <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                                <p className="text-sm text-[#4FF0C8] font-medium mb-4">{project.role}</p>
                                <p className="text-[#A0A4B8] text-sm leading-relaxed mb-6 flex-grow">
                                    {project.desc}
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-auto">
                                {project.tags.map(tag => (
                                    <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-[#A0A4B8] bg-[#1A1D26] px-2 py-1 rounded">{tag}</span>
                                ))}
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
