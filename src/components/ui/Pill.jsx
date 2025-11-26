import React from 'react';

const Pill = ({ text }) => (
    <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#101626] text-[#4FF0C8] border border-[#4FF0C8]/20">
        {text}
    </span>
);

export default Pill;
