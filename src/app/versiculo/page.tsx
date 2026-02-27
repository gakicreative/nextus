"use client";

import { useState, useEffect } from "react";
import { DailyVerseData } from "@/lib/bible/types";
import { loadCrossReferences, loadBibleData, getDailyVerse } from "@/lib/bible";
import { Sparkles, BookOpen, Link2, Share2 } from "lucide-react";

export default function VersiculoPage() {
    const [dailyVerse, setDailyVerse] = useState<DailyVerseData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            await loadBibleData();
            const refs = await loadCrossReferences();
            const verse = getDailyVerse(refs);
            setDailyVerse(verse);
            setLoading(false);
        }
        load();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <Sparkles className="animate-pulse text-[#a8c7fa] mx-auto mb-4" size={32} />
                    <p className="text-sm text-[#8d9199]">Preparando o versículo do dia...</p>
                </div>
            </div>
        );
    }

    if (!dailyVerse) return null;

    return (
        <div className="min-h-screen max-w-[1440px] mx-auto px-6 py-10">
            {/* Header */}
            <div className="text-center mb-12 animate-fade-in">
                <div className="flex items-center justify-center gap-2 mb-3">
                    <Sparkles size={16} className="text-[#a8c7fa]" />
                    <span className="text-xs font-medium text-[#c3c6cf] uppercase tracking-[0.2em]">
                        Versículo do Dia
                    </span>
                    <Sparkles size={16} className="text-[#a8c7fa]" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-gradient-primary">
                    Palavra para Hoje
                </h1>
                <p className="text-sm text-[#8d9199] mt-2">
                    {new Date().toLocaleDateString("pt-BR", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                    })}
                </p>
            </div>

            {/* Daily Verse Card */}
            <div className="max-w-2xl mx-auto animate-slide-up">
                <div className="relative md-surface-container glow-primary overflow-hidden">
                    {/* Decorative gradients */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#a8c7fa] via-[#dfbbde] to-[#a8c7fa]" />
                    <div className="absolute top-0 right-0 w-40 h-40 bg-[rgba(168,199,250,0.05)] rounded-full blur-[80px]" />
                    <div className="absolute bottom-0 left-0 w-40 h-40 bg-[rgba(223,187,222,0.05)] rounded-full blur-[80px]" />

                    <div className="relative p-8 md:p-12">
                        {/* Quote mark */}
                        <div className="text-6xl text-[#a8c7fa] opacity-20 font-serif leading-none mb-4">
                            ❝
                        </div>

                        {/* Verse text */}
                        <blockquote className="text-xl md:text-2xl font-serif leading-relaxed text-[#e2e2e9] mb-6">
                            {dailyVerse.text}
                        </blockquote>

                        {/* Reference */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <BookOpen size={16} className="text-[#a8c7fa]" />
                                <cite className="text-sm font-semibold text-[#a8c7fa] not-italic">
                                    {dailyVerse.label}
                                </cite>
                            </div>
                            <button
                                onClick={() => {
                                    if (navigator.share) {
                                        navigator.share({
                                            title: "Versículo do Dia — Arco Eterno",
                                            text: `"${dailyVerse.text}" — ${dailyVerse.label}`,
                                        });
                                    }
                                }}
                                className="p-2 rounded-full hover:bg-[rgba(255,255,255,0.08)] transition-colors"
                            >
                                <Share2 size={16} className="text-[#8d9199]" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Cross-References */}
                {dailyVerse.crossReferences.length > 0 && (
                    <div className="mt-8 animate-fade-in">
                        <div className="flex items-center gap-2 mb-4">
                            <Link2 size={16} className="text-[#dfbbde]" />
                            <h2 className="text-sm font-semibold text-[#dfbbde] uppercase tracking-wider">
                                Referências Relacionadas
                            </h2>
                        </div>
                        <div className="grid gap-3">
                            {dailyVerse.crossReferences.map((ref, i) => (
                                <div key={i} className="md-surface-container glass-card-hover p-4">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-xs font-semibold text-[#a8c7fa]">
                                            {ref.fromLabel}
                                        </span>
                                        <span className="text-[#8d9199]">→</span>
                                        <span className="text-xs font-semibold text-[#dfbbde]">
                                            {ref.toLabel}
                                        </span>
                                    </div>
                                    {ref.toText && (
                                        <p className="text-sm text-[#c3c6cf] font-serif line-clamp-2">
                                            {ref.toText}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
