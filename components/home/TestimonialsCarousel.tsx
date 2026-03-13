"use client";

import { useState, useEffect, useRef } from "react";
import { Star, ChevronLeft, ChevronRight, Quote, MessageSquarePlus, X } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const testimonials = [
    {
        id: 1,
        name: "Sarah Jenkins",
        country: "United Kingdom",
        text: "Seeing the orangutans in the wild was the highlight of our Indonesia trip. The guides were incredibly knowledgeable and respectful of the animals. Truly a magical experience!",
        rating: 5,
    },
    {
        id: 2,
        name: "Markus Müller",
        country: "Germany",
        text: "We did the 2-day jungle survival trek. It was challenging but so rewarding. Waking up to the sounds of the rainforest is something I'll never forget.",
        rating: 5,
    },
    {
        id: 3,
        name: "Elena Rossi",
        country: "Italy",
        text: "Highly recommend Bukit Lawang! The ethical approach to wildlife tourism here is exactly what we were looking for. The traditional lunch provided was also delicious.",
        rating: 5,
    },
];

export default function TestimonialsCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [formRating, setFormRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);

    const slideRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const formRef = useRef<HTMLDivElement>(null);

    const nextSlide = () => {
        gsap.to(slideRef.current, {
            opacity: 0,
            x: -20,
            duration: 0.3,
            onComplete: () => {
                setCurrentIndex((prev) => (prev + 1) % testimonials.length);
                gsap.fromTo(slideRef.current, { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.3 });
            },
        });
    };

    const prevSlide = () => {
        gsap.to(slideRef.current, {
            opacity: 0,
            x: 20,
            duration: 0.3,
            onComplete: () => {
                setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
                gsap.fromTo(slideRef.current, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.3 });
            },
        });
    };

    // Auto-play (only if form is closed)
    useEffect(() => {
        if (isFormOpen) return;
        const timer = setInterval(nextSlide, 8000);
        return () => clearInterval(timer);
    }, [isFormOpen]);

    useGSAP(() => {
        gsap.from(containerRef.current, {
            y: 50,
            opacity: 0,
            duration: 1,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
            }
        });
    }, { scope: containerRef });

    // Animate form in/out
    useEffect(() => {
        if (isFormOpen && formRef.current) {
            gsap.fromTo(formRef.current,
                { opacity: 0, scale: 0.9, y: 20 },
                { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: "back.out(1.2)" }
            );
        }
    }, [isFormOpen]);

    const activeTestimonial = testimonials[currentIndex];

    return (
        <section ref={containerRef} className="py-24 bg-forest relative w-full overflow-hidden">
            {/* Decorative large quote */}
            <Quote className="absolute -top-10 -left-10 w-96 h-96 text-white/5 rotate-12 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
                        Voices from the Jungle
                    </h2>
                    <p className="text-sage">What our adventurers say about their experience</p>
                </div>

                <div className="max-w-4xl mx-auto relative">
                    <div
                        ref={slideRef}
                        className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-10 md:p-16 text-center shadow-2xl relative"
                    >
                        <div className="flex justify-center mb-6">
                            {[...Array(activeTestimonial.rating)].map((_, i) => (
                                <Star key={i} className="w-6 h-6 text-gold fill-gold" />
                            ))}
                        </div>

                        <p className="text-xl md:text-2xl font-heading leading-relaxed text-white mb-10 italic">
                            "{activeTestimonial.text}"
                        </p>

                        <div className="flex flex-col items-center gap-2">
                            <h4 className="font-bold text-lg text-white">{activeTestimonial.name}</h4>
                            <p className="text-sage text-sm uppercase tracking-wide">{activeTestimonial.country}</p>
                        </div>
                    </div>

                    {/* Controls */}
                    {!isFormOpen && (
                        <div className="flex justify-center flex-wrap gap-4 mt-8">
                            <button
                                onClick={prevSlide}
                                className="p-3 rounded-full border border-white/30 text-white hover:bg-white hover:text-forest transition-colors"
                                aria-label="Previous testimonial"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => setIsFormOpen(true)}
                                className="px-6 py-3 rounded-full bg-gold text-forest hover:bg-white hover:text-forest transition-colors font-bold flex items-center gap-2 shadow-lg"
                            >
                                <MessageSquarePlus className="w-5 h-5" />
                                Leave a Review
                            </button>
                            <button
                                onClick={nextSlide}
                                className="p-3 rounded-full border border-white/30 text-white hover:bg-white hover:text-forest transition-colors"
                                aria-label="Next testimonial"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    )}

                    {/* Review Form Modal Overlay inside section */}
                    {isFormOpen && (
                        <div className="absolute inset-0 z-50 flex items-center justify-center p-4">
                            {/* Backdrop filter inside relative container */}
                            <div className="absolute inset-0 bg-forest/90 backdrop-blur-md rounded-3xl" onClick={() => setIsFormOpen(false)}></div>

                            <div ref={formRef} className="relative bg-white w-full max-w-lg rounded-3xl p-8 shadow-2xl z-10">
                                <button
                                    onClick={() => setIsFormOpen(false)}
                                    className="absolute top-4 right-4 p-2 text-slate/50 hover:text-forest hover:bg-sage/20 rounded-full transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>

                                <h3 className="text-2xl font-heading font-bold text-forest mb-2">Share Your Experience</h3>
                                <p className="text-sm text-slate/70 mb-6 font-body">Your feedback helps us grow and helps others choose their adventure.</p>

                                <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); alert('Review submitted successfully! (Demo)'); setIsFormOpen(false); }}>
                                    <div className="flex flex-col gap-1">
                                        <label className="text-sm font-bold text-slate">Your Name</label>
                                        <input type="text" className="border border-slate/20 rounded-xl px-4 py-3 focus:outline-none focus:border-forest w-full" required />
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <label className="text-sm font-bold text-slate">Rating</label>
                                        <div className="flex gap-2 py-2">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <button
                                                    key={star}
                                                    type="button"
                                                    onClick={() => setFormRating(star)}
                                                    onMouseEnter={() => setHoverRating(star)}
                                                    onMouseLeave={() => setHoverRating(0)}
                                                    className="focus:outline-none transition-transform hover:scale-110"
                                                >
                                                    <Star className={`w-8 h-8 ${star <= (hoverRating || formRating) ? 'text-gold fill-gold' : 'text-slate/20 stroke-slate/30'}`} />
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <label className="text-sm font-bold text-slate">Your Review</label>
                                        <textarea rows={4} className="border border-slate/20 rounded-xl px-4 py-3 focus:outline-none focus:border-forest w-full" required placeholder="Tell us about the trek, the guides, the orangutans..."></textarea>
                                    </div>

                                    <button type="submit" className="bg-forest text-white font-bold text-lg py-3 rounded-xl hover:bg-moss transition-all mt-2 w-full">
                                        Submit Review
                                    </button>
                                </form>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
