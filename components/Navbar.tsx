import React from 'react';
import Link from 'next/link';

export default function Navbar() {
    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Offers', path: '/offers' },
        { name: 'Rooms & Suites', path: '/rooms' },
        { name: 'Dining', path: '/dining' },
        { name: 'Spa', path: '/spa' },
        { name: 'Gallery', path: '/gallery' }
    ];

    const bookingUrl = "https://www.booking.com/searchresults.html?ss=Miami";

    return (
        <nav className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 lg:px-8 h-20 flex items-center justify-between">

                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-stone-800 rounded-full flex items-center justify-center text-white font-playfair italic">L</div>
                    <span className="font-playfair text-xl tracking-widest uppercase text-stone-800">
            Lumina <span className="text-sm font-inter text-gray-500 tracking-widest">Miami</span>
          </span>
                </Link>

                <div className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link, idx) => (
                        <Link key={idx} href={link.path} className="text-sm font-medium text-gray-600 hover:text-stone-800 transition-colors uppercase tracking-wide">
                            {link.name}
                        </Link>
                    ))}
                </div>

                <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden md:block bg-stone-800 text-white px-6 py-3 text-xs tracking-[0.2em] uppercase font-semibold cursor-pointer hover:bg-stone-700 transition-colors text-center"
                >
                    Reserve Now
                </a>

            </div>
        </nav>
    );
}