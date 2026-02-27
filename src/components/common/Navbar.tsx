"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Sparkles, Home } from "lucide-react";

const navItems = [
    { href: "/", label: "Início", icon: Home },
    { href: "/leitura", label: "Leitura Bíblica", icon: BookOpen },
    { href: "/versiculo", label: "Versículo do Dia", icon: Sparkles },
];

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[rgba(168,199,250,0.1)] bg-[rgba(15,20,30,0.85)] backdrop-blur-xl">
            <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#a8c7fa] to-[#dfbbde] flex items-center justify-center shadow-lg group-hover:shadow-[0_0_20px_rgba(168,199,250,0.3)] transition-shadow duration-300">
                        <span className="text-[#003062] font-bold text-lg">✦</span>
                    </div>
                    <span className="text-xl font-bold text-gradient-primary tracking-tight">
                        Arco Eterno
                    </span>
                </Link>

                {/* Navigation Tabs */}
                <div className="flex items-center gap-1">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`
                  flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
                  ${isActive
                                        ? "bg-[#00458a] text-[#d5e3ff]"
                                        : "text-[#c3c6cf] hover:text-[#e2e2e9] hover:bg-[rgba(255,255,255,0.05)]"
                                    }
                `}
                            >
                                <Icon size={18} className={isActive ? "text-[#a8c7fa]" : ""} />
                                <span className="hidden sm:inline">{item.label}</span>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}
