import React from 'react';

export default function ContentSection() {
    return (
        <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20 md:py-32">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                <div className="max-w-md">
                    <h2 className="font-playfair text-4xl md:text-5xl text-stone-800 mb-8 italic leading-tight">
                        Miami Daylife <br /> Starts Here
                    </h2>

                    <div className="space-y-6 text-gray-600 leading-relaxed font-light text-sm md:text-base">
                        <p>
                            Unwind with our elevated pool experience at Lumina Miami with your very own VIP cabana oasis. Surrounded by stunning Biscayne Bay views, allow the breeze to take you to another level while enjoying the ultimate poolside experience.
                        </p>
                        <p>
                            The relaxed space is perfect for the family, a birthday celebration, or simply because you want to experience the extraordinary. Discover a taste of pure luxury in the heart of the city.
                        </p>
                    </div>
                </div>

                <div className="relative h-[400px] md:h-[500px] w-full overflow-hidden shadow-lg">
                    <div
                        className="absolute inset-0 bg-cover bg-center hover:scale-105 transition-transform duration-1000"
                        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1000&auto=format&fit=crop')" }}
                    />
                </div>

            </div>
        </section>
    );
}