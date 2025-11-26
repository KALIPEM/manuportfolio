import React from 'react';

const Footer = () => {
    return (
        <footer className="py-8 border-t border-[#1A1D26] text-center text-[#71768A] text-sm">
            <div className="max-w-[1120px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                <p>© {new Date().getFullYear()} Manu Narayanan. All rights reserved.</p>
                <div className="flex gap-6">
                    <a href="#" className="hover:text-[#4FF0C8] transition-colors">LinkedIn</a>
                    <a href="#" className="hover:text-[#4FF0C8] transition-colors">Email</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
