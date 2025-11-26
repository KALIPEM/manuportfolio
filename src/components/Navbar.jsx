import React from 'react';
import { NAV_ITEMS } from '../data/constants';

const Navbar = ({ activeSection, handleSmoothScroll }) => {
    return (
        <nav className="fixed right-6 top-1/2 transform -translate-y-1/2 z-50 flex flex-col gap-4 items-end hidden md:flex">
            {NAV_ITEMS.map((item) => {
                const id = item.href.replace('#', '');
                const isActive = activeSection === id;

                return (
                    <a
                        key={item.label}
                        href={item.href}
                        onClick={(e) => handleSmoothScroll(e, item.href)}
                        className="group flex items-center gap-3"
                    >
                        {/* Label (Visible only when active or hovered) */}
                        <span
                            className={`text-xs font-bold tracking-wider uppercase transition-all duration-300 ${isActive
                                ? 'opacity-100 translate-x-0 text-[#4FF0C8]'
                                : 'opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 text-[#A0A4B8]'
                                }`}
                        >
                            {item.label}
                        </span>

                        {/* Dot / Pill */}
                        <div
                            className={`transition-all duration-300 rounded-full shadow-[0_0_15px_rgba(0,0,0,0.5)] ${isActive
                                ? 'w-3 h-3 bg-[#4FF0C8] border border-[#4FF0C8]'
                                : 'w-2 h-2 bg-[#1A1D26] border border-[#A0A4B8]/30 group-hover:border-[#4FF0C8] group-hover:bg-[#4FF0C8]/50 group-hover:scale-125'
                                }`}
                        />
                    </a>
                );
            })}
        </nav>
    );
};

export default Navbar;
