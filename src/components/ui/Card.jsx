import React from 'react';

const Card = ({ children, className = "" }) => (
    <div className={`bg-[#0C0F16] border border-[#1A1D26] rounded-[24px] p-6 md:p-8 hover:border-[#4FF0C8]/40 hover:translate-y-[-4px] hover:shadow-2xl hover:shadow-[#4FF0C8]/5 transition-all duration-300 ${className}`}>
        {children}
    </div>
);

export default Card;
