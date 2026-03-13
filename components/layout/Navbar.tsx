"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Globe } from "lucide-react";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();
    const currentLang = pathname?.split("/")[1] || "en";


    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: `/${currentLang}` },
        { name: "About", href: `/${currentLang}/about` },
        { name: "Jungle Trekking", href: `/${currentLang}/jungle-trekking` },
        { name: "Packages", href: `/${currentLang}/packages` },
        { name: "Contact", href: `/${currentLang}/contact` },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-forest/95 backdrop-blur-xl py-4 shadow-xl border-b border-gold/10" : "bg-transparent py-6"
                }`}
        >
            <div className="container mx-auto px-6 h-full flex items-center justify-between">
                {/* Logo */}
                <Link href={`/${currentLang}`} className="flex items-center gap-2">
                    <span className="font-heading text-2xl font-bold text-white tracking-wide">
                        Bukit Lawang<span className="text-gold">.</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-white hover:text-gold text-sm uppercase tracking-wider font-semibold transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Right side icons Desktop */}
                <div className="hidden md:flex items-center gap-4">
                    <div className="flex items-center gap-2 text-white bg-white/10 px-3 py-1.5 rounded-full border border-white/20 hover:bg-white/20 transition-colors cursor-pointer">
                        <Globe className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wide">EN</span>
                    </div>
                    <Link
                        href={`/${currentLang}/packages`}
                        className="bg-gold text-forest px-5 py-2 rounded-full font-bold text-sm tracking-wide hover:bg-white hover:text-forest transition-all transform hover:scale-105"
                    >
                        Book Now
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="absolute top-full left-0 right-0 bg-forest backdrop-blur-xl h-screen flex flex-col items-center pt-10 gap-8 md:hidden shadow-2xl">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-white hover:text-gold text-xl uppercase tracking-wider font-heading transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <div className="flex flex-col items-center gap-6 mt-8">
                        <div className="flex items-center gap-2 text-white bg-white/10 px-4 py-2 rounded-full border border-white/20">
                            <Globe className="w-5 h-5" />
                            <span className="text-sm font-bold uppercase tracking-wide">EN | ID</span>
                        </div>
                        <Link
                            href={`/${currentLang}/packages`}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="bg-gold text-forest px-8 py-3 rounded-full font-bold text-lg tracking-wide"
                        >
                            Book Now
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}
