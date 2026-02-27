"use client";

import { useEffect, useState } from "react";
import { CrossReference, BibleBook, BibleChapter } from "@/lib/bible/types";
import { BIBLE_BOOKS, formatReference } from "@/lib/bible/utils";
import { loadBibleData, getChapter } from "@/lib/bible/verse-lookup";
import { loadCrossReferences, getCrossReferencesForVerse, resolveCrossReference } from "@/lib/bible/cross-references";
import { X, BookOpen, Link2, MapPin } from "lucide-react";

interface CentralPanelProps {
    crossRef: CrossReference | null;
    onClose: () => void;
}

export default function CentralPanel({ crossRef, onClose }: CentralPanelProps) {
    const [chapter, setChapter] = useState<BibleChapter | null>(null);
    const [bookName, setBookName] = useState("");
    const [relatedRefs, setRelatedRefs] = useState<ReturnType<typeof resolveCrossReference>[]>([]);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (!crossRef) { setVisible(false); return; }
        const timer = setTimeout(() => setVisible(true), 10);

        async function loadData() {
            const books = await loadBibleData();
            const allRefs = await loadCrossReferences();
            const { bookId, chapter: ch, verse } = crossRef!.from;
            const book = BIBLE_BOOKS.find((b) => b.id === bookId);
            setBookName(book?.name || "");
            const chapterData = getChapter(books, bookId, ch);
            setChapter(chapterData || null);
            const related = getCrossReferencesForVerse(allRefs, bookId, ch, verse)
                .slice(0, 15)
                .map(resolveCrossReference);
            setRelatedRefs(related);
        }
        loadData();
        return () => clearTimeout(timer);
    }, [crossRef]);

    if (!crossRef) return null;

    const { chapter: chNum, verse: vNum } = crossRef.from;

    return (
        <div
            className={`fixed inset-0 z-[80] flex items-center justify-center p-4 transition-all duration-500 ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
            onClick={onClose}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-[rgba(0,0,0,0.7)] backdrop-blur-sm" />

            {/* Panel */}
            <div
                className={`relative glass-card w-full max-w-[1200px] max-h-[85vh] overflow-hidden transition-transform duration-500 ${visible ? "scale-100" : "scale-95"}`}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-[rgba(168,199,250,0.15)]">
                    <div className="flex items-center gap-3">
                        <BookOpen size={20} className="text-[#a8c7fa]" />
                        <h2 className="text-lg font-semibold text-[#e2e2e9]">
                            {bookName} {chNum}
                        </h2>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-[rgba(223,187,222,0.2)] text-[#dfbbde]">
                            v.{vNum}
                        </span>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-full hover:bg-[rgba(255,255,255,0.08)] transition-colors"
                    >
                        <X size={18} className="text-[#c3c6cf]" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex flex-col lg:flex-row h-[calc(85vh-72px)] overflow-hidden">
                    {/* LEFT: Bible Chapter (62%) */}
                    <div className="lg:w-[62%] overflow-y-auto p-6 border-r border-[rgba(168,199,250,0.08)]">
                        <h3 className="text-sm font-medium text-[#a8c7fa] mb-4 uppercase tracking-wider">
                            {bookName} — Capítulo {chNum}
                        </h3>
                        <div className="bible-text space-y-1">
                            {chapter?.verses.map((v) => (
                                <span
                                    key={v.number}
                                    className={`inline ${v.number === vNum ? "verse-highlight block my-2 rounded" : ""}`}
                                >
                                    <sup className="verse-number">{v.number}</sup>
                                    {v.text}{" "}
                                </span>
                            ))}
                            {!chapter && (
                                <p className="text-[#8d9199] italic">Carregando texto bíblico...</p>
                            )}
                        </div>
                    </div>

                    {/* RIGHT: Cross-Refs & Details (38%) */}
                    <div className="lg:w-[38%] overflow-y-auto p-6 space-y-6">
                        {/* Cross-References */}
                        <section>
                            <div className="flex items-center gap-2 mb-3">
                                <Link2 size={16} className="text-[#dfbbde]" />
                                <h3 className="text-sm font-semibold text-[#dfbbde] uppercase tracking-wider">
                                    Referências Cruzadas
                                </h3>
                            </div>
                            <div className="space-y-2">
                                {relatedRefs.map((ref, i) => (
                                    <div
                                        key={i}
                                        className="md-surface-container glass-card-hover p-3 cursor-pointer"
                                    >
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-xs font-semibold text-[#a8c7fa]">
                                                {ref.fromLabel}
                                            </span>
                                            <span className="text-[#8d9199]">→</span>
                                            <span className="text-xs font-semibold text-[#dfbbde]">
                                                {ref.toLabel}
                                            </span>
                                        </div>
                                        {ref.toText && (
                                            <p className="text-xs text-[#c3c6cf] line-clamp-2 font-serif">
                                                {ref.toText}
                                            </p>
                                        )}
                                    </div>
                                ))}
                                {relatedRefs.length === 0 && (
                                    <p className="text-xs text-[#8d9199] italic">
                                        Nenhuma referência cruzada encontrada para este versículo.
                                    </p>
                                )}
                            </div>
                        </section>

                        {/* Maps & Visual Details */}
                        <section>
                            <div className="flex items-center gap-2 mb-3">
                                <MapPin size={16} className="text-[#a8c7fa]" />
                                <h3 className="text-sm font-semibold text-[#a8c7fa] uppercase tracking-wider">
                                    Mapas e Detalhes Visuais
                                </h3>
                            </div>
                            <div className="md-surface-container p-4">
                                <div className="w-full h-40 rounded-lg bg-[rgba(15,20,30,0.8)] flex items-center justify-center border border-[rgba(168,199,250,0.1)]">
                                    <div className="text-center">
                                        <MapPin size={24} className="text-[#43474e] mx-auto mb-2" />
                                        <p className="text-xs text-[#8d9199]">
                                            Mapa disponível em breve
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Themes & People */}
                        <section>
                            <h3 className="text-sm font-semibold text-[#bdc7dc] uppercase tracking-wider mb-3">
                                Temas e Pessoas
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {getThemesForBook(crossRef.from.bookId).map((theme, i) => (
                                    <span
                                        key={i}
                                        className="text-xs px-3 py-1.5 rounded-full bg-[rgba(223,187,222,0.1)] border border-[rgba(223,187,222,0.2)] text-[#dfbbde]"
                                    >
                                        {theme}
                                    </span>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}

function getThemesForBook(bookId: number): string[] {
    const themes: Record<number, string[]> = {
        1: ["Criação", "Aliança", "Abraão", "Jacó", "José", "Promessa"],
        2: ["Libertação", "Moisés", "Faraó", "Páscoa", "Lei", "Mandamentos"],
        19: ["Louvor", "Adoração", "Oração", "Confiança", "Davi", "Sabedoria"],
        43: ["Palavra", "Luz", "Vida Eterna", "Jesus", "Espírito Santo", "Amor"],
        45: ["Justificação", "Graça", "Fé", "Pecado", "Salvação", "Esperança"],
        66: ["Fim dos Tempos", "Trono", "Cordeiro", "Nova Jerusalém", "Juízo", "Vitória"],
    };
    return themes[bookId] || ["Escritura", "Sabedoria", "Fé"];
}
