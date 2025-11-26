import React from 'react';

const SectionHeading = ({ children, subtitle }) => (
    <div className="mb-12 md:mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight font-display">
            {children}
        </h2>
        {subtitle && (
            <p className="text-[#A0A4B8] text-lg md:text-xl max-w-2xl leading-relaxed">
                {subtitle}
            </p>
        )}
        <div className="h-1 w-20 bg-[#4FF0C8] mt-6 rounded-full opacity-80" />
    </div>
);

export default SectionHeading;
