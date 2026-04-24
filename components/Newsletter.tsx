import React from 'react';

export default function Newsletter() {
    return (
        <section className="bg-stone-800 py-24 border-t border-stone-700">
            <div className="max-w-2xl mx-auto px-4 text-center">
                <h2 className="font-playfair text-3xl md:text-4xl text-white mb-4 italic">
                    Join the Lumina Club
                </h2>

                <p className="text-white font-light text-base mb-16 leading-relaxed">
                    Subscribe to receive exclusive offers, early access to new packages, and a complimentary welcome gift upon your next arrival.
                </p>

                <div className="flex flex-col gap-4 max-w-lg mx-auto">
                    <input
                        type="email"
                        placeholder="Your email address"
                        className="w-full bg-transparent border border-stone-500 text-white px-6 py-3 focus:outline-none focus:border-white placeholder-stone-400 font-light transition-colors"
                    />
                    <button className="w-full bg-white text-stone-900 px-8 py-3 text-xs tracking-[0.2em] uppercase font-bold hover:bg-stone-200 transition-colors">
                        SUBSCRIBE
                    </button>
                </div>
            </div>
        </section>
    );
}