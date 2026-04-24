import React from 'react';

export default function OffersPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
            <h1 className="font-playfair text-4xl md:text-5xl text-stone-800 text-center mb-16 italic">Exclusive Offers</h1>
            <div className="grid md:grid-cols-2 gap-12">
                {[
                    { title: 'Weekend Getaway', desc: 'Enjoy 20% off your weekend stay including a complimentary breakfast.' },
                    { title: 'Stay Longer, Save More', desc: 'Book 4 nights or more and receive a 30% discount on your entire stay.' }
                ].map((offer, i) => (
                    <div key={i} className="bg-white border border-gray-200 p-8 shadow-sm">
                        <h3 className="font-playfair text-2xl text-stone-800 mb-4">{offer.title}</h3>
                        <p className="text-gray-600 font-light mb-6 leading-relaxed">{offer.desc}</p>
                        <div className="inline-block border-b border-stone-800 text-stone-800 pb-1 text-sm tracking-widest uppercase cursor-pointer">View Details</div>
                    </div>
                ))}
            </div>
        </div>
    );
}