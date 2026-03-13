import PackagesPreview from "@/components/home/PackagesPreview";

export default function PackagesPage() {
    return (
        <div className="min-h-screen bg-paper pt-32 pb-24">
            <div className="container mx-auto px-6 text-center max-w-3xl mb-16">
                <h1 className="text-5xl font-heading font-bold text-forest mb-6">Trekking Packages</h1>
                <p className="text-xl text-slate/80 leading-relaxed font-body">
                    From a gentle half-day stroll to a deep rainforest survival expedition, choose the adventure that calls to you.
                </p>
            </div>

            <PackagesPreview />

            <div className="container mx-auto px-6 mt-16 text-center">
                <h2 className="text-3xl font-heading font-bold text-forest mb-6">Not sure which package fits you?</h2>
                <a
                    href="https://api.whatsapp.com/send?phone=6281234567890&text=Hi%20Mas%20Hendra,%20I%20would%20like%20to%20consult%20about%20a%20custom%20trekking%20package."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block border-2 border-forest text-forest px-8 py-4 rounded-full font-bold hover:bg-forest hover:text-white transition-all"
                >
                    Consult via WhatsApp
                </a>
            </div>
        </div>
    );
}
