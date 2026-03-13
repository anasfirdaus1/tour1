"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Instagram, Camera } from "lucide-react";

export default function MomentsGallery() {
    const containerRef = useRef<HTMLDivElement>(null);
    const galleryRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.fromTo(containerRef.current?.querySelector(".header-content") as Element,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 85%",
                }
            }
        );

        if (galleryRef.current) {
            gsap.fromTo(galleryRef.current.children,
                { scale: 0.9, opacity: 0, y: 30 },
                {
                    scale: 1,
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 75%",
                    }
                }
            );
        }
    }, { scope: containerRef });

    const moments = [
        // 1. Orangutan close up
        { src: "https://images.unsplash.com/photo-1541014741259-de529411b96a?q=80&w=800&auto=format&fit=crop", span: "md:col-span-2 md:row-span-2" },
        // 2. Trekkers in the jungle river
        { src: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=800&auto=format&fit=crop", span: "md:col-span-1 md:row-span-1" },
        // 3. Close up flora / rainforest detail
        { src: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800&auto=format&fit=crop", span: "md:col-span-1 md:row-span-1" },
        // 4. Wide jungle landscape
        { src: "https://images.unsplash.com/photo-1518182170546-076616fdcbac?q=80&w=800&auto=format&fit=crop", span: "md:col-span-2 md:row-span-1" },
        // 5. Smiling local guide / community member
        { src: "https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=800&auto=format&fit=crop", span: "md:col-span-1 md:row-span-1" },
        // 6. Suspension bridge / jungle path
        { src: "https://images.unsplash.com/photo-1596423735880-5f2a689b903e?q=80&w=800&auto=format&fit=crop", span: "md:col-span-1 md:row-span-1" },
    ];

    return (
        <section ref={containerRef} className="py-24 bg-white w-full overflow-hidden">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="header-content flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-3 mb-4">
                            <Camera className="w-5 h-5 text-gold" />
                            <p className="text-moss uppercase tracking-widest font-bold text-sm">Our Community</p>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-forest">
                            Moments of Goodness
                        </h2>
                        <p className="text-slate/70 mt-4 max-w-xl font-body">
                            Experience the joy, the wonder, and the unforgettable connections made in the heart of Bukit Lawang.
                        </p>
                    </div>
                    <a
                        href="#"
                        className="bg-forest/5 hover:bg-forest/10 text-forest border border-forest/20 px-6 py-3 rounded-full tracking-wide font-bold transition-all flex items-center gap-2"
                    >
                        <Instagram className="w-5 h-5" />
                        Follow @bukitlawang.trek
                    </a>
                </div>

                <div ref={galleryRef} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-3 lg:grid-rows-2 gap-4 h-auto md:h-[800px] lg:h-[600px]">
                    {moments.map((moment, idx) => (
                        <div
                            key={idx}
                            className={`relative rounded-3xl overflow-hidden group cursor-pointer w-full h-full ${moment.span}`}
                        >
                            <img
                                src={moment.src}
                                alt={`Jungle moment ${idx + 1}`}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                                loading="lazy"
                            />
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-forest/20 group-hover:bg-transparent transition-colors duration-500"></div>
                            {/* Hover icon */}
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="bg-white/20 backdrop-blur-md p-4 rounded-full">
                                    <Instagram className="w-8 h-8 text-white" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
