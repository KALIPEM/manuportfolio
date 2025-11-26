import React, { memo } from 'react';

const OrbitVisual = () => {
    return (
        <div className="relative w-full h-[400px] flex items-center justify-center opacity-90 scale-75 md:scale-100">
            {/* Core */}
            <div className="absolute w-24 h-24 bg-[#0C0F16] rounded-full border border-[#4FF0C8]/30 flex items-center justify-center z-10 shadow-[0_0_40px_rgba(79,240,200,0.15)]">
                <div className="w-3 h-3 bg-[#4FF0C8] rounded-full animate-pulse" />
            </div>

            {/* Ring 1 */}
            <div className="absolute w-64 h-64 rounded-full border border-[#1A1D26] animate-[spin_10s_linear_infinite] opacity-60" />
            <div className="absolute w-64 h-64 rounded-full animate-[spin_15s_linear_infinite]">
                <div className="w-3 h-3 bg-[#3D8CFF] rounded-full absolute -top-1.5 left-1/2 transform -translate-x-1/2 shadow-[0_0_10px_rgba(61,140,255,0.8)]" />
            </div>

            {/* Ring 2 */}
            <div className="absolute w-96 h-96 rounded-full border border-[#1A1D26] animate-[spin_20s_linear_infinite_reverse] opacity-40" />
            <div className="absolute w-96 h-96 rounded-full animate-[spin_25s_linear_infinite_reverse]">
                <div className="w-4 h-4 bg-[#4FF0C8] rounded-full absolute top-1/4 left-0 shadow-[0_0_15px_rgba(79,240,200,0.6)]" />
                <div className="w-2 h-2 bg-white rounded-full absolute bottom-1/4 right-0 opacity-50" />
            </div>

            {/* Connecting Lines (Static Aesthetic) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                <line x1="50%" y1="50%" x2="20%" y2="20%" stroke="#3D8CFF" strokeWidth="1" />
                <line x1="50%" y1="50%" x2="80%" y2="30%" stroke="#4FF0C8" strokeWidth="1" />
                <line x1="50%" y1="50%" x2="50%" y2="90%" stroke="#A0A4B8" strokeWidth="1" />
            </svg>
        </div>
    );
};

export default memo(OrbitVisual);
