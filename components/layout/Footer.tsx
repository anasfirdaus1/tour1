"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Facebook, Instagram, Youtube, MapPin, Mail, Phone } from "lucide-react";

export default function Footer() {
    const pathname = usePathname();
    const currentLang = pathname?.split("/")[1] || "en";

    return (
        <footer className="bg-forest text-white/80 pt-20 pb-10">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-white/10 pb-12">
                {/* Brand Column */}
                <div className="flex flex-col gap-6">
                    <Link href={`/${currentLang}`} className="flex items-center gap-2">
                        <span className="font-heading text-2xl font-bold text-white tracking-wide">
                            Bukit Lawang<span className="text-gold">.</span>
                        </span>
                    </Link>
                    <p className="text-sm leading-relaxed max-w-sm">
                        Embark on a life-changing journey through the ancient rainforests of Gunung Leuser National Park. Authentic, ethical, and unforgettable jungle trekking experiences.
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                        <div className="bg-moss/30 text-sage text-xs font-bold px-3 py-1.5 rounded-full border border-moss">
                            ✓ Verified Local Guide
                        </div>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-white font-heading text-lg font-semibold mb-6">Quick Links</h4>
                    <ul className="flex flex-col gap-3 text-sm">
                        <li><Link href={`/${currentLang}/about`} className="hover:text-gold transition-colors">Our Story & Ethics</Link></li>
                        <li><Link href={`/${currentLang}/jungle-trekking`} className="hover:text-gold transition-colors">Jungle Trekking</Link></li>
                        <li><Link href={`/${currentLang}/packages`} className="hover:text-gold transition-colors">Trekking Packages</Link></li>
                        <li><Link href={`/${currentLang}/gallery`} className="hover:text-gold transition-colors">Photo Gallery</Link></li>
                        <li><Link href={`/${currentLang}/faq`} className="hover:text-gold transition-colors">FAQs & Tips</Link></li>
                    </ul>
                </div>

                {/* Packages */}
                <div>
                    <h4 className="text-white font-heading text-lg font-semibold mb-6">Popular Treks</h4>
                    <ul className="flex flex-col gap-3 text-sm">
                        <li><Link href={`/${currentLang}/packages#discovery`} className="hover:text-gold transition-colors">The Discovery (Half Day)</Link></li>
                        <li><Link href={`/${currentLang}/packages#odyssey`} className="hover:text-gold transition-colors">Orangutan Odyssey (Full Day)</Link></li>
                        <li><Link href={`/${currentLang}/packages#survival`} className="hover:text-gold transition-colors">Jungle Survival (2D1N)</Link></li>
                        <li><Link href={`/${currentLang}/packages#expedition`} className="hover:text-gold transition-colors">Deep Forest Expedition (3D2N)</Link></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h4 className="text-white font-heading text-lg font-semibold mb-6">Contact Us</h4>
                    <ul className="flex flex-col gap-4 text-sm">
                        <li className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-gold shrink-0" />
                            <span>Jalan Masyarakat, Bukit Lawang, Bohorok, Langkat, North Sumatra, Indonesia 20774</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone className="w-5 h-5 text-gold shrink-0" />
                            <a href="tel:+6281234567890" className="hover:text-white transition-colors">+62 812 3456 7890</a>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail className="w-5 h-5 text-gold shrink-0" />
                            <a href="mailto:hello@bukitlawangtrek.com" className="hover:text-white transition-colors">hello@bukitlawangtrek.com</a>
                        </li>
                    </ul>
                    <div className="flex gap-4 mt-6">
                        <a href="#" className="bg-white/5 p-2 rounded-full hover:bg-gold hover:text-forest transition-all">
                            <Instagram className="w-5 h-5" />
                        </a>
                        <a href="#" className="bg-white/5 p-2 rounded-full hover:bg-gold hover:text-forest transition-all">
                            <Facebook className="w-5 h-5" />
                        </a>
                        <a href="#" className="bg-white/5 p-2 rounded-full hover:bg-gold hover:text-forest transition-all">
                            <Youtube className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 mt-8 flex flex-col md:flex-row items-center justify-between text-xs text-white/50">
                <p>© {new Date().getFullYear()} Wisata Bukit Lawang. All rights reserved.</p>
                <div className="flex gap-4 mt-4 md:mt-0">
                    <Link href={`/${currentLang}/privacy`} className="hover:text-white">Privacy Policy</Link>
                    <Link href={`/${currentLang}/terms`} className="hover:text-white">Terms of Service</Link>
                </div>
            </div>
        </footer>
    );
}
