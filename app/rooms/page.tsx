import React from 'react';

export default function RoomsPage() {
    return (
        <div>
            <div className="h-[40vh] bg-stone-200 relative flex items-center justify-center">
                <div className="absolute inset-0 bg-[url('/images/main/ocean_view_suite.jpg')] bg-cover bg-center opacity-60 mix-blend-multiply"></div>
                <h1 className="relative font-playfair text-5xl text-white italic drop-shadow-lg">Rooms & Suites</h1>
            </div>

            <div className="max-w-7xl mx-auto px-4 lg:px-8 py-20 space-y-24">
                {[
                    {
                        title: 'Ocean View Suite',
                        img: '/images/rooms/ocean_view_suite.jpg',
                        desc: 'Wake up to the soothing sounds of the Atlantic. This expansive suite features floor-to-ceiling windows, a private balcony, and elegant furnishings, offering the perfect blend of coastal serenity and modern luxury.'
                    },
                    {
                        title: 'Oasis Penthouse',
                        img: '/images/rooms/oasis_penthouse.jpeg',
                        desc: 'Elevate your Miami experience in our crown jewel. The Penthouse boasts panoramic skyline views, a private terrace, expansive living areas, and exclusive access to our VIP services for an unforgettable stay.'
                    },
                    {
                        title: 'Deluxe City Room',
                        img: '/images/rooms/deluxe_city_room.jpg',
                        desc: 'Designed for the modern explorer, this stylish room provides a cozy retreat after a day in the sun. Enjoy thoughtful amenities, plush bedding, and a vibrant view of the Miami city streets.'
                    }
                ].map((room, i) => (
                    <div key={i} className={`flex flex-col ${i % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}>
                        <div className="w-full md:w-1/2 h-[400px] bg-gray-200 relative">
                            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${room.img}')` }} />
                        </div>
                        <div className="w-full md:w-1/2">
                            <h2 className="font-playfair text-3xl text-stone-800 mb-6">{room.title}</h2>
                            <p className="text-gray-600 font-light leading-relaxed mb-8">{room.desc}</p>
                            <div className="bg-white border border-stone-800 text-stone-800 px-6 py-3 text-xs tracking-widest uppercase inline-block cursor-pointer hover:bg-stone-800 hover:text-white transition-colors">Discover More</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}