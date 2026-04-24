'use client';

import React, { useState } from 'react';

export default function Hero() {
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');

    let bookingUrl = "https://www.booking.com/searchresults.html?ss=Miami";
    if (checkIn) {
        bookingUrl += `&checkin=${checkIn}`;
    }
    if (checkOut) {
        bookingUrl += `&checkout=${checkOut}`;
    }

    return (
        <section className="relative w-full">
            <div className="w-full h-[60vh] md:h-[75vh] relative bg-stone-200">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2000&auto=format&fit=crop')" }}
                />
                <div className="absolute inset-0 bg-black/10" />
            </div>

            <div className="w-full max-w-7xl mx-auto px-4 relative">
                <div className="md:absolute right-4 lg:right-8 -top-32 w-full md:w-[380px] bg-white p-8 shadow-2xl border border-gray-100 mt-[-4rem] md:mt-0 relative z-20">

                    <h3 className="font-playfair text-2xl text-stone-800 mb-6 text-center">Plan Your Stay</h3>

                    {/* Działające pola wyboru daty */}
                    <div className="space-y-4 mb-6">
                        <div className="border border-gray-300 p-2 flex flex-col focus-within:border-stone-800 transition-colors">
                            <label className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Check-in</label>
                            <input
                                type="date"
                                value={checkIn}
                                onChange={(e) => setCheckIn(e.target.value)}
                                className="w-full focus:outline-none text-stone-800 text-sm bg-transparent cursor-pointer"
                            />
                        </div>
                        <div className="border border-gray-300 p-2 flex flex-col focus-within:border-stone-800 transition-colors">
                            <label className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Check-out</label>
                            <input
                                type="date"
                                value={checkOut}
                                min={checkIn}
                                onChange={(e) => setCheckOut(e.target.value)}
                                className="w-full focus:outline-none text-stone-800 text-sm bg-transparent cursor-pointer"
                            />
                        </div>
                    </div>

                    <a
                        href={bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full bg-stone-800 text-white py-4 text-center text-xs tracking-[0.2em] uppercase font-semibold mb-4 hover:bg-stone-700 transition-colors cursor-pointer"
                    >
                        Book Now
                    </a>

                    <p className="text-[10px] text-gray-400 text-center uppercase tracking-wider">
                        *Best rate guaranteed.
                    </p>
                </div>
            </div>
        </section>
    );
}