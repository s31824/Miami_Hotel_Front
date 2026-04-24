import React from 'react';

export default function Footer() {
    return (
        <footer className="w-full bg-stone-900 text-white py-12 text-center text-sm font-light tracking-wider mt-auto">
            <p>© {new Date().getFullYear()} Lumina Hotel Miami. All rights reserved.</p>
        </footer>
    );
}