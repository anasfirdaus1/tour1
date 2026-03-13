"use client";

import { MessageCircle } from "lucide-react";
import { useState } from "react";

export default function WhatsAppFloat() {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div className="fixed bottom-6 right-6 z-50 flex items-end gap-3 pointer-events-none">
            {/* Speech Bubble */}
            <div
                className={`bg-white text-forest px-4 py-3 rounded-2xl rounded-br-none shadow-xl border border-sage/50 transition-all duration-300 transform origin-bottom-right ${isHovered ? "scale-100 opacity-100" : "scale-0 opacity-0"
                    }`}
            >
                <p className="text-sm font-semibold max-w-[150px] leading-tight">
                    Questions? Ask me about the jungle! 🌿
                </p>
            </div>

            <a
                href="https://api.whatsapp.com/send?phone=6281234567890&text=Hi%20Mas%20Hendra,%20I%20have%20a%20question%20about%20the%20jungle%20trek."
                target="_blank"
                rel="noopener noreferrer"
                className="w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 hover:shadow-[0_0_30px_rgba(37,211,102,0.5)] transition-all duration-300 relative z-10 group pointer-events-auto"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                aria-label="Chat on WhatsApp"
            >
                <MessageCircle className="w-8 h-8 group-hover:animate-pulse" />
                {/* Pulse effect */}
                <span className="absolute top-0 left-0 w-full h-full rounded-full bg-[#25D366] opacity-50 animate-ping -z-10"></span>
            </a>
        </div>
    );
}
