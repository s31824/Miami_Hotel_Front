import React from 'react';

export default function SpaPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
            <h1 className="font-playfair text-4xl md:text-5xl text-stone-800 mb-8 italic">Wellness & Spa</h1>
            <div className="aspect-video w-full bg-stone-200 relative mb-12 overflow-hidden shadow-lg">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center hover:scale-105 transition-transform duration-1000" />
            </div>
            <p className="text-gray-600 font-light leading-relaxed">
                Rejuvenate your mind, body, and soul. Our sanctuary offers a range of holistic treatments, massages, and therapies designed to restore balance and harmony to your life.
            </p>
        </div>
    );
}