"use client";

import { usePathname, useRouter } from "next/navigation";
import { Globe } from "lucide-react";

export default function LanguageSwitcher() {
    const pathname = usePathname();
    const router = useRouter();

    // Extract current language from URL
    const currentLang = pathname?.split("/")[1] || "en";
    const alternateLang = currentLang === "en" ? "id" : "en";

    const toggleLanguage = () => {
        if (!pathname) return;
        const newPath = pathname.replace(`/${currentLang}`, `/${alternateLang}`);
        router.push(newPath || `/${alternateLang}`);
    };

    return (
        <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 text-white bg-white/10 px-3 py-1.5 rounded-full border border-white/20 hover:bg-white/20 transition-colors cursor-pointer group"
        >
            <Globe className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
            <span className="text-xs font-bold uppercase tracking-wide">
                {currentLang === "en" ? "EN | id" : "id | EN"}
            </span>
        </button>
    );
}
