import Link from "next/link";
import { TreePine, Compass, Footprints } from "lucide-react";

export default function JungleTrekkingPage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <div className="h-[60vh] relative flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1542640244-7e672d6cb466?q=80&w=2672&auto=format&fit=crop")' }}
                >
                    <div className="absolute inset-0 bg-forest/60 mix-blend-multiply"></div>
                </div>
                <div className="relative z-10 text-center px-6">
                    <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-4">Jungle Trekking</h1>
                    <p className="text-xl text-white/90">Step into the ancient Leuser Ecosystem.</p>
                    {/* The instruction implies adding a WhatsApp link. Assuming it should be a new link below the paragraph. */}
                    <Link
                        href="https://api.whatsapp.com/send?phone=6281234567890&text=Hi%20Mas%20Hendra,%20I'm%20interested%20in%20the%20Jungle%20Trekking%20experience!"
                        target="_blank"
                        className="mt-6 inline-block bg-gold text-forest px-6 py-3 rounded-full font-bold text-lg hover:bg-forest hover:text-white transition-all"
                    >
                        Contact us on WhatsApp
                    </Link>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-6 py-24 max-w-5xl">
                <div className="grid md:grid-cols-3 gap-12 mb-20">
                    <div className="text-center">
                        <div className="bg-moss/10 w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6">
                            <TreePine className="w-8 h-8 text-forest" />
                        </div>
                        <h3 className="text-xl font-bold text-forest mb-3">Pristine Nature</h3>
                        <p className="text-slate/70">Wander through towering dipterocarp trees, ancient vines, and crystal clear streams.</p>
                    </div>
                    <div className="text-center">
                        <div className="bg-moss/10 w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6">
                            <Footprints className="w-8 h-8 text-forest" />
                        </div>
                        <h3 className="text-xl font-bold text-forest mb-3">Wildlife Tracking</h3>
                        <p className="text-slate/70">Spot wild orangutans, Thomas Leaf monkeys, macaques, and exotic hornbills.</p>
                    </div>
                    <div className="text-center">
                        <div className="bg-moss/10 w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6">
                            <Compass className="w-8 h-8 text-forest" />
                        </div>
                        <h3 className="text-xl font-bold text-forest mb-3">Expert Navigation</h3>
                        <p className="text-slate/70">Our native guides ensure your safety while showing you the secrets of the jungle.</p>
                    </div>
                </div>

                <div className="bg-paper p-10 md:p-16 rounded-3xl text-center">
                    <h2 className="text-3xl font-heading font-bold text-forest mb-6">Ready to hit the trail?</h2>
                    <p className="text-slate/80 mb-8 max-w-2xl mx-auto">
                        We have carefully designed trekking packages varying from easy 3-hour walks to intense multi-day survival camps.
                    </p>
                    <Link href="/packages" className="bg-gold text-forest px-8 py-4 rounded-full font-bold text-lg hover:bg-forest hover:text-white transition-all">
                        View Trekking Packages
                    </Link>
                </div>
            </div>
        </div>
    );
}
