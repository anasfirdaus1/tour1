"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Leaf, Map, HeartHandshake } from "lucide-react";

const trustPillars = [
    {
        icon: <Leaf className="w-8 h-8 text-gold" />,
        title: "Ethical Wildlife Encounters",
        description: "We deeply respect the wild. No feeding, no touching&mdash;just pure, natural observation.",
    },
    {
        icon: <Map className="w-8 h-8 text-gold" />,
        title: "Expert Local Guides",
        description: "Born and raised in Bukit Lawang, our certified guides know every secret path.",
    },
    {
        icon: <HeartHandshake className="w-8 h-8 text-gold" />,
        title: "Tailored Experiences",
        description: "From a gentle 3-hour stroll to a 5-day deep jungle expedition, we craft the perfect trek.",
    },
];

export default function TrustSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textWrapperRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Header reveal
        gsap.fromTo(textWrapperRef.current,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 85%",
                },
            }
        );

        // Image reveal
        gsap.fromTo(imageRef.current,
            { x: -50, opacity: 0 },
            {
                x: 0,
                opacity: 1,
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 75%",
                }
            }
        );

        // Cards stagger reveal
        if (cardsRef.current) {
            gsap.fromTo(cardsRef.current.children,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 75%",
                    },
                }
            );
        }
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-24 bg-paper w-full overflow-hidden">
            <div className="container mx-auto px-6">
                <div ref={textWrapperRef} className="max-w-3xl flex flex-col items-start mb-12 md:mb-16">
                    <p className="text-sage uppercase tracking-widest font-bold text-sm mb-4">Why Trek With Us</p>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-slate">
                        The Green Sanctuary Promise
                    </h2>
                    <div className="h-1 w-24 bg-gold mt-6 rounded-full"></div>
                </div>

                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    {/* Image Side */}
                    <div className="w-full lg:w-1/2 relative">
                        <div className="absolute inset-0 bg-gold rounded-3xl translate-x-4 translate-y-4"></div>
                        <img
                            ref={imageRef}
                            src="/images/trust_bg.png"
                            alt="Trust our expert guides"
                            className="relative z-10 w-full rounded-3xl object-cover h-[350px] md:h-[500px] shadow-2xl"
                        />

                        {/* Floating Experience Widget */}
                        <div className="absolute -bottom-6 -left-6 z-20 bg-white p-6 rounded-3xl shadow-2xl flex flex-col items-center border border-sage/20 animate-bounce cursor-default">
                            <span className="text-4xl font-heading font-black text-forest">10+</span>
                            <span className="text-xs uppercase tracking-widest font-bold text-slate/70 mt-1">Years</span>
                            <span className="text-sm font-semibold text-gold text-center leading-tight mt-1">Experience</span>
                        </div>

                        {/* Floating Rating Widget */}
                        <div className="hidden sm:flex absolute -top-6 -right-6 z-20 bg-forest text-white p-5 rounded-3xl shadow-2xl items-center gap-4 border border-gold/30">
                            <div className="flex flex-col">
                                <span className="text-sm font-bold opacity-80 uppercase tracking-widest">Rated 5/5</span>
                                <span className="text-gold font-bold">Excellent</span>
                            </div>
                            <div className="text-3xl">⭐</div>
                        </div>
                    </div>

                    {/* Content Side */}
                    <div ref={cardsRef} className="w-full lg:w-1/2 flex flex-col gap-6">
                        {trustPillars.map((pillar, idx) => (
                            <div
                                key={idx}
                                className="bg-white rounded-3xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 group border border-sage/20 flex flex-col sm:flex-row gap-6 items-start"
                            >
                                <div className="bg-moss/10 min-w-16 min-h-16 rounded-2xl flex items-center justify-center group-hover:bg-forest group-hover:scale-110 transition-all duration-300">
                                    {pillar.icon}
                                </div>
                                <div>
                                    <h3 className="text-xl md:text-2xl font-heading font-bold text-forest mb-2">
                                        {pillar.title}
                                    </h3>
                                    <p className="text-slate/80 leading-relaxed font-body">
                                        {pillar.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
