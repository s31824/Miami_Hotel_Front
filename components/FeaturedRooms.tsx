import React from 'react';
import Link from 'next/link';

export default function FeaturedRooms() {
    return (
        <section className="py-24 bg-[#FAF9F6]">
            <div className="max-w-7xl mx-auto px-4 lg:px-8">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <p className="text-xs tracking-[0.2em] text-gray-500 uppercase mb-3">Our Signature</p>
                        <h2 className="font-playfair text-4xl text-stone-800 italic">Accommodations</h2>
                    </div>
                    <Link href="/rooms" className="hidden md:block text-sm border-b border-stone-800 text-stone-800 pb-1 uppercase tracking-widest hover:text-gray-500 transition-colors">
                        View All Rooms
                    </Link>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="group cursor-pointer">
                        <div className="w-full h-[400px] overflow-hidden mb-6 relative">
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                                style={{ backgroundImage: "url('https://www.fontainebleau.com/uploads/2025/12/Ocean-Front-2-Bedroom-Suite-4-2-scaled.jpg')" }}
                            />
                        </div>
                        <h3 className="font-playfair text-2xl text-stone-800 mb-2">Ocean View Suite</h3>
                        <p className="text-gray-500 font-light text-sm">From $450 / night</p>
                    </div>

                    <div className="group cursor-pointer">
                        <div className="w-full h-[400px] overflow-hidden mb-6 relative">
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                                style={{ backgroundImage: "url('https://luxuryforsale.properties/wp-content/uploads/2025/09/penthouse-oasis-club-marbella-4-768x512.jpeg')" }}
                            />
                        </div>
                        <h3 className="font-playfair text-2xl text-stone-800 mb-2">Oasis Penthouse</h3>
                        <p className="text-gray-500 font-light text-sm">From $850 / night</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

