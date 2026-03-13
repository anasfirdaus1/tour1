"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Clock, Mountain, Users } from "lucide-react";

const packages = [
    {
        id: "discovery",
        title: "The Discovery",
        duration: "Half Day (3 Hours)",
        difficulty: "Easy / Family Friendly",
        groupSize: "2-6 People",
        price: "€35",
        image: "/images/pkg_discovery.png",
        description: "A gentle introduction to the jungle&apos;s wonders. Perfect for a quick encounter with nature and a high chance to spot semi-wild orangutans.",
    },
    {
        id: "odyssey",
        title: "The Orangutan Odyssey",
        duration: "Full Day (6-7 Hours)",
        difficulty: "Moderate",
        groupSize: "2-6 People",
        price: "€55",
        image: "/images/pkg_odyssey.png",
        description: "Our most popular trek. Dive deep into the Gunung Leuser National Park with a traditional jungle lunch and a thrilling tube ride back.",
        featured: true,
    },
    {
        id: "survival",
        title: "The Jungle Survival",
        duration: "2 Days, 1 Night",
        difficulty: "Challenging",
        groupSize: "2-6 People",
        price: "€90",
        image: "/images/pkg_survival.png",
        description: "For the true adventurer. Fall asleep to the sounds of the rainforest, camp by the river, and wake up to the mist over the Bahorok River.",
    },
];

export default function PackagesPreview() {
    const containerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);
    const pathname = usePathname();
    const currentLang = pathname?.split("/")[1] || "en";

    useGSAP(() => {
        if (cardsRef.current) {
            gsap.fromTo(cardsRef.current.children,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    },
                }
            );
        }
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-24 bg-white relative overflow-hidden w-full">
            {/* Background Decorative Element */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-sage/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-4 md:gap-6">
                    <div className="max-w-xl">
                        <p className="text-moss uppercase tracking-widest font-bold text-xs sm:text-sm mb-2 md:mb-4">Choose Your Adventure</p>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-forest leading-tight">
                            Unforgettable <br className="hidden sm:block" /> Trekking Packages
                        </h2>
                    </div>
                    <Link
                        href={`/${currentLang}/packages`}
                        className="text-forest border-b border-forest hover:text-gold hover:border-gold pb-1 transition-all uppercase tracking-wider text-xs sm:text-sm font-bold mt-2 md:mt-0"
                    >
                        View All Packages →
                    </Link>
                </div>

                <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {packages.map((pkg) => (
                        <div
                            key={pkg.id}
                            className={`flex flex-col rounded-3xl overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all duration-500 group border ${pkg.featured ? 'border-gold border-2 -translate-y-4' : 'border-sage/30'}`}
                        >
                            {/* Image Container */}
                            <div className="h-64 overflow-hidden relative">
                                {pkg.featured && (
                                    <div className="absolute top-4 right-4 bg-gold text-forest text-xs font-bold px-3 py-1 rounded-full z-10 uppercase tracking-wider">
                                        Most Popular
                                    </div>
                                )}
                                <div
                                    className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-700 ease-in-out"
                                    style={{ backgroundImage: `url(${pkg.image})` }}
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"></div>
                                <div className="absolute bottom-4 left-6 text-white">
                                    <span className="text-3xl font-heading font-bold">{pkg.price}</span>
                                    <span className="text-sm opacity-80"> /person</span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-8 flex-1 flex flex-col">
                                <h3 className="text-2xl font-heading font-bold text-forest mb-3 group-hover:text-moss transition-colors">
                                    {pkg.title}
                                </h3>
                                <p className="text-slate/70 text-sm mb-6 flex-1">
                                    {pkg.description}
                                </p>

                                {/* Specs */}
                                <div className="flex flex-col gap-3 border-t border-sage/30 pt-6 mb-8">
                                    <div className="flex items-center gap-3 text-slate">
                                        <Clock className="w-4 h-4 text-gold" />
                                        <span className="text-sm font-semibold">{pkg.duration}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate">
                                        <Mountain className="w-4 h-4 text-gold" />
                                        <span className="text-sm">{pkg.difficulty}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate">
                                        <Users className="w-4 h-4 text-gold" />
                                        <span className="text-sm">{pkg.groupSize}</span>
                                    </div>
                                </div>

                                <Link
                                    href={`/${currentLang}/contact?package=${pkg.id}#booking-form`}
                                    className="w-full py-4 rounded-xl text-center font-bold tracking-wide transition-all bg-forest text-white hover:bg-moss"
                                >
                                    Booking Now
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
