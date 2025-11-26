import React from 'react';
import { Mail, Phone, Linkedin, ExternalLink, Download } from 'lucide-react';
import { OWNER } from '../data/constants';

const Contact = () => {
    return (
        <section id="contact" className="py-24 px-6 bg-gradient-to-b from-[#050509] to-[#0C0F16] min-h-screen flex flex-col justify-center">
            <div className="max-w-[1120px] mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">

                {/* Text & Links Column */}
                <div className="text-center md:text-left">
                    <div className="w-16 h-16 bg-[#1A1D26] rounded-full flex items-center justify-center mx-auto md:mx-0 mb-6 text-[#4FF0C8] shadow-[0_0_30px_rgba(79,240,200,0.1)]">
                        <Mail className="w-8 h-8" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's Talk Operations</h2>
                    <p className="text-[#A0A4B8] mb-10 text-lg leading-relaxed">
                        Open to roles and collaborations in operations leadership, energy retail, and AI-driven systems design.
                    </p>

                    <div className="space-y-4 mb-12">
                        <a href={`mailto:${OWNER.email}`} className="block p-4 bg-[#101626] border border-[#1A1D26] rounded-xl hover:border-[#4FF0C8] transition-colors flex items-center justify-between group">
                            <span className="text-[#A0A4B8] group-hover:text-white transition-colors">{OWNER.email}</span>
                            <ExternalLink className="w-4 h-4 text-[#4FF0C8]" />
                        </a>
                        <a href={`tel:${OWNER.phone}`} className="block p-4 bg-[#101626] border border-[#1A1D26] rounded-xl hover:border-[#4FF0C8] transition-colors flex items-center justify-between group">
                            <span className="text-[#A0A4B8] group-hover:text-white transition-colors">{OWNER.phone}</span>
                            <Phone className="w-4 h-4 text-[#4FF0C8]" />
                        </a>
                        <a href={OWNER.linkedin} target="_blank" rel="noreferrer" className="block p-4 bg-[#0077b5]/10 border border-[#0077b5]/20 rounded-xl hover:bg-[#0077b5]/20 transition-colors flex items-center justify-between group">
                            <span className="text-[#0077b5] font-medium">Connect on LinkedIn</span>
                            <Linkedin className="w-4 h-4 text-[#0077b5]" />
                        </a>
                    </div>

                    <button className="w-full md:w-auto px-8 py-4 bg-[#4FF0C8] text-[#050509] font-bold rounded-xl hover:bg-[#3adfb8] transition-colors shadow-lg flex items-center justify-center gap-2">
                        <Download className="w-5 h-5" /> Download Resume
                    </button>
                </div>

                {/* Image Column */}
                <div className="relative group perspective">
                    {/* Decorative blur behind */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#4FF0C8] to-[#3D8CFF] opacity-20 blur-[50px] rounded-full -z-10 group-hover:opacity-30 transition-opacity duration-500"></div>

                    <img
                        src="https://ik.imagekit.io/kalidaspem/manunarayanan.png"
                        alt="Operations and Systems Visualization"
                        className="w-full rounded-[24px] border border-[#1A1D26] shadow-2xl transform transition-transform duration-500 hover:scale-[1.02] hover:rotate-1"
                        loading="lazy"
                    />
                </div>

            </div>
        </section>
    );
};

export default Contact;
