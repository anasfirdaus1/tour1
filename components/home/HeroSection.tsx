"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ChevronDown } from "lucide-react";
import ParticleField from "@/components/three/ParticleField";

export default function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);
    const pathname = usePathname();
    const currentLang = pathname?.split("/")[1] || "en";

    useGSAP(() => {
        // Initial reveal animation
        const tl = gsap.timeline();

        tl.fromTo(bgRef.current,
            { scale: 1.1 },
            {
                scale: 1,
                duration: 2,
                ease: "power2.out"
            }
        )
            .fromTo(textRef.current?.children || [],
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.2,
                    ease: "power3.out",
                },
                "-=1.5"
            );

        // Parallax scroll animation
        gsap.to(bgRef.current, {
            yPercent: 30,
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
            },
        });

        gsap.to(textRef.current, {
            yPercent: 50,
            opacity: 0,
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
            },
        });
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-forest">
            {/* Cinematic Background Image */}
            <div
                ref={bgRef}
                className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat z-0"
                style={{ backgroundImage: 'url("/images/hero_bg.png")' }}
            >
                {/* Dark overlay to ensure text readability */}
                <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/20 to-black/70"></div>
            </div>

            {/* 3D Particles */}
            <ParticleField />

            {/* Content */}
            <div className="relative z-20 container mx-auto px-6 h-[80vh] flex flex-col items-center justify-center text-center mt-20 md:mt-0">
                <div ref={textRef} className="max-w-4xl flex flex-col items-center gap-4 md:gap-6">
                    <p className="text-gold uppercase tracking-[0.2em] font-bold text-xs md:text-sm lg:text-base">
                        Journey into the wild
                    </p>
                    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-bold text-white leading-tight drop-shadow-xl">
                        Step Into <br /> The Wild
                    </h1>
                    <p className="text-white/90 text-base sm:text-lg md:text-2xl mt-2 md:mt-4 font-body max-w-2xl font-light drop-shadow-md leading-relaxed px-4 md:px-0">
                        Embark on a life-changing journey through the ancient rainforests of Gunung Leuser National Park. Authentic, ethical, and unforgettable.
                    </p>
                    <div className="mt-6 md:mt-8 flex flex-col sm:flex-row gap-3 md:gap-4 w-full sm:w-auto px-4 sm:px-0">
                        <Link
                            href={`/${currentLang}/packages`}
                            className="bg-gold text-forest px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-base md:text-lg tracking-wide hover:bg-white hover:text-forest transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(221,184,146,0.3)] w-full sm:w-auto text-center"
                        >
                            Explore Trekking Packages
                        </Link>
                        <Link
                            href={`/${currentLang}/about`}
                            className="bg-black/30 backdrop-blur-md text-white border border-white/20 px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-base md:text-lg tracking-wide hover:bg-white/20 hover:border-white/50 transition-all w-full sm:w-auto text-center"
                        >
                            Our Story
                        </Link>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-bounce">
                <p className="text-white/60 text-xs uppercase tracking-widest font-bold">Scroll Down</p>
                <ChevronDown className="text-white/60 w-6 h-6" />
            </div>
        </section>
    );
}
