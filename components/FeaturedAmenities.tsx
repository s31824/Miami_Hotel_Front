import React from 'react';
import { Waves, UtensilsCrossed, Sparkles, Wine } from 'lucide-react';

export default function FeaturedAmenities() {
    const amenities = [
        { icon: <Waves strokeWidth={1} size={40} />, title: 'Private Cabanas', desc: 'Relax by our rooftop infinity pool.' },
        { icon: <UtensilsCrossed strokeWidth={1} size={40} />, title: 'Fine Dining', desc: 'Experience culinary masterpieces.' },
        { icon: <Sparkles strokeWidth={1} size={40} />, title: 'Holistic Spa', desc: 'Rejuvenate your body and mind.' },
        { icon: <Wine strokeWidth={1} size={40} />, title: 'Lounge Bar', desc: 'Sip signature cocktails at sunset.' },
    ];

    return (
        <section className="bg-white py-24 border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
                <h2 className="font-playfair text-3xl md:text-4xl text-stone-800 mb-16 italic">The Lumina Experience</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {amenities.map((item, i) => (
                        <div key={i} className="flex flex-col items-center group cursor-pointer">
                            <div className="text-stone-400 mb-6 group-hover:text-stone-800 transition-colors duration-300 transform group-hover:-translate-y-2">
                                {item.icon}
                            </div>
                            <h3 className="font-playfair text-xl text-stone-800 mb-3">{item.title}</h3>
                            <p className="text-sm text-gray-500 font-light leading-relaxed max-w-[200px]">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}