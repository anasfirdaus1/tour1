"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function CTASection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);
    const pathname = usePathname();
    const currentLang = pathname?.split("/")[1] || "en";

    useGSAP(() => {
        // Parallax background
        gsap.to(bgRef.current, {
            yPercent: 30,
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
            },
        });

        // Content reveal
        gsap.fromTo(containerRef.current?.querySelector(".cta-content") as Element,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 85%",
                },
            }
        );
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
            {/* Background with Parallax */}
            <div
                ref={bgRef}
                className="absolute inset-0 w-full h-[130%] bg-cover bg-center -top-[15%]"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1542385151-efd9000785a0?q=80&w=2000&auto=format&fit=crop")' }}
            >
                <div className="absolute inset-0 bg-forest/80 mix-blend-multiply"></div>
            </div>

            <div className="relative z-10 container mx-auto px-6 text-center cta-content">
                <h2 className="text-5xl md:text-7xl font-heading font-bold text-white mb-6 drop-shadow-lg">
                    Ready to meet the <br /><span className="text-gold italic">King of the Forest?</span>
                </h2>
                <p className="text-xl text-white/90 font-light max-w-2xl mx-auto mb-10 drop-shadow-md">
                    Our spots fill up fast, especially during the dry season. Secure your jungle adventure today and make memories that will last a lifetime.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href={`/${currentLang}/packages`}
                        className="bg-gold text-forest px-8 py-4 rounded-full font-bold text-lg tracking-wide hover:bg-white transition-all transform hover:-translate-y-1 shadow-xl"
                    >
                        Choose a Package
                    </Link>
                    <a
                        href="https://api.whatsapp.com/send?phone=6281234567890&text=Hi%20Mas%20Hendra,%20I'm%20ready%20to%20book%20a%20trek!"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-transparent text-white border-2 border-white px-8 py-4 rounded-full font-bold text-lg tracking-wide hover:bg-white/10 transition-all backdrop-blur-sm"
                    >
                        Chat via WhatsApp
                    </a>
                </div>
            </div>
        </section>
    );
}
