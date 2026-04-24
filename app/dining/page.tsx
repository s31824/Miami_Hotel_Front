import React from 'react';

export default function DiningPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-20 text-center">
            <h1 className="font-playfair text-4xl md:text-5xl text-stone-800 mb-8 italic">Culinary Excellence</h1>
            <p className="text-gray-600 font-light max-w-2xl mx-auto mb-16 leading-relaxed">
                Savor exquisite flavors crafted by our world-class chefs. From our signature waterfront restaurant to our intimate cocktail lounge, every bite is an experience.
            </p>
            <div className="w-full h-[500px] bg-stone-200 relative mb-12">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center" />
            </div>
        </div>
    );
}