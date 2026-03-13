import Link from "next/link";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-paper pt-32 pb-24">
            <div className="container mx-auto px-6 max-w-4xl text-center">
                <h1 className="text-5xl font-heading font-bold text-forest mb-6">Our Story & Ethics</h1>
                <p className="text-xl text-slate/80 leading-relaxed font-body mb-12">
                    Bukit Lawang is more than just a destination; it&apos;s our home. We are a team of passionate, native guides dedicated to preserving the Gunung Leuser National Park while sharing its magic with the world in an ethical, sustainable way.
                </p>

                <div className="bg-white p-10 rounded-3xl shadow-xl border border-sage/20 mb-16 text-left">
                    <p className="text-slate/70 mb-4">
                        Our story doesn&apos;t begin in a boardroom; it begins on the muddy trails of Mount Leuser.
                    </p>
                    <p className="text-slate/70">
                        When you trek with us, you are not just a tourist. You are a guest in our home, and your visit directly supports local conservation efforts and the livelihoods of our community.
                    </p>
                </div>

                <Link href="/packages" className="bg-gold text-forest px-8 py-4 rounded-full font-bold text-lg hover:bg-forest hover:text-white transition-all">
                    Explore Our Treks
                </Link>
            </div>
        </div>
    );
}
