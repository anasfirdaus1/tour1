"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

// Register GSAP plugins
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function GsapProvider({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    useLayoutEffect(() => {
        // Refresh ScrollTrigger when path changes
        ScrollTrigger.refresh();
    }, [pathname]);

    return <>{children}</>;
}
