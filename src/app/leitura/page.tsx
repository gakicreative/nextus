"use client";

import { useState, useEffect } from "react";
import { BIBLE_BOOKS } from "@/lib/bible/utils";
import { loadBibleData, getChapter } from "@/lib/bible/verse-lookup";
import { BibleBook, BibleChapter, BookMeta } from "@/lib/bible/types";
import { BookOpen, ChevronRight, Bookmark, BookmarkCheck, ArrowLeft } from "lucide-react";

type ViewMode = "books" | "chapters" | "reading";

export default function LeituraPage() {
    const [books, setBooks] = useState<BibleBook[]>([]);
    const [viewMode, setViewMode] = useState<ViewMode>("books");
    const [selectedBook, setSelectedBook] = useState<BookMeta | null>(null);
    const [selectedChapter, setSelectedChapter] = useState<BibleChapter | null>(null);
    const [bookmarks, setBookmarks] = useState<string[]>([]);

    useEffect(() => {
        loadBibleData().then(setBooks);
        const saved = localStorage.getItem("arco-eterno-bookmarks");
        if (saved) setBookmarks(JSON.parse(saved));
    }, []);

    const handleBookClick = (meta: BookMeta) => {
        setSelectedBook(meta);
        setViewMode("chapters");
    };

    const handleChapterClick = (chNum: number) => {
        if (!selectedBook) return;
        const ch = getChapter(books, selectedBook.id, chNum);
        if (ch) {
            setSelectedChapter(ch);
            setViewMode("reading");
        }
    };

    const toggleBookmark = (key: string) => {
        const updated = bookmarks.includes(key)
            ? bookmarks.filter((b) => b !== key)
            : [...bookmarks, key];
        setBookmarks(updated);
        localStorage.setItem("arco-eterno-bookmarks", JSON.stringify(updated));
    };

    const goBack = () => {
        if (viewMode === "reading") setViewMode("chapters");
        else if (viewMode === "chapters") setViewMode("books");
    };

    const availableBookIds = books.map((b) => b.id);

    return (
        <div className="min-h-screen max-w-[1440px] mx-auto px-6 py-10">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
                {viewMode !== "books" && (
                    <button onClick={goBack} className="p-2 rounded-full hover:bg-[rgba(255,255,255,0.08)] transition-colors">
                        <ArrowLeft size={20} className="text-[#a8c7fa]" />
                    </button>
                )}
                <div>
                    <h1 className="text-3xl font-bold text-gradient-primary">Leitura Bíblica</h1>
                    <p className="text-sm text-[#8d9199] mt-1">
                        {viewMode === "books" && "Selecione um livro para começar"}
                        {viewMode === "chapters" && selectedBook && `${selectedBook.name} — selecione um capítulo`}
                        {viewMode === "reading" && selectedBook && selectedChapter && `${selectedBook.name} ${selectedChapter.number}`}
                    </p>
                </div>
            </div>

            {/* Book List */}
            {viewMode === "books" && (
                <div className="animate-fade-in">
                    {/* Antigo Testamento */}
                    <h2 className="text-sm font-semibold text-[#a8c7fa] uppercase tracking-wider mb-4">
                        Antigo Testamento
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 mb-8">
                        {BIBLE_BOOKS.filter((b) => b.testament === "AT").map((book) => {
                            const available = availableBookIds.includes(book.id);
                            return (
                                <button
                                    key={book.id}
                                    onClick={() => available && handleBookClick(book)}
                                    disabled={!available}
                                    className={`md-surface-container p-3 text-left transition-all duration-200 ${available
                                        ? "hover:bg-[rgba(36,45,69,1)] cursor-pointer"
                                        : "opacity-40 cursor-not-allowed"
                                        }`}
                                >
                                    <p className="text-sm font-medium text-[#e2e2e9] truncate">{book.name}</p>
                                    <p className="text-xs text-[#8d9199] mt-0.5">{book.chaptersCount} cap.</p>
                                </button>
                            );
                        })}
                    </div>

                    {/* Novo Testamento */}
                    <h2 className="text-sm font-semibold text-[#dfbbde] uppercase tracking-wider mb-4">
                        Novo Testamento
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
                        {BIBLE_BOOKS.filter((b) => b.testament === "NT").map((book) => {
                            const available = availableBookIds.includes(book.id);
                            return (
                                <button
                                    key={book.id}
                                    onClick={() => available && handleBookClick(book)}
                                    disabled={!available}
                                    className={`md-surface-container p-3 text-left transition-all duration-200 ${available
                                        ? "hover:bg-[rgba(36,45,69,1)] cursor-pointer"
                                        : "opacity-40 cursor-not-allowed"
                                        }`}
                                >
                                    <p className="text-sm font-medium text-[#e2e2e9] truncate">{book.name}</p>
                                    <p className="text-xs text-[#8d9199] mt-0.5">{book.chaptersCount} cap.</p>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Chapter List */}
            {viewMode === "chapters" && selectedBook && (
                <div className="animate-fade-in">
                    <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-2">
                        {Array.from({ length: selectedBook.chaptersCount }, (_, i) => i + 1).map((chNum) => {
                            const bmKey = `${selectedBook.id}:${chNum}`;
                            const isBookmarked = bookmarks.includes(bmKey);
                            return (
                                <button
                                    key={chNum}
                                    onClick={() => handleChapterClick(chNum)}
                                    className="md-surface-container hover:bg-[rgba(36,45,69,1)] p-3 text-center relative group"
                                >
                                    <span className="text-lg font-semibold text-[#e2e2e9]">{chNum}</span>
                                    {isBookmarked && (
                                        <BookmarkCheck size={12} className="absolute top-1 right-1 text-[#a8c7fa]" />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Reading View */}
            {viewMode === "reading" && selectedBook && selectedChapter && (
                <div className="animate-fade-in max-w-3xl mx-auto">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-semibold text-[#e2e2e9]">
                            {selectedBook.name} {selectedChapter.number}
                        </h2>
                        <button
                            onClick={() => toggleBookmark(`${selectedBook.id}:${selectedChapter.number}`)}
                            className="p-2 rounded-full hover:bg-[rgba(255,255,255,0.08)] transition-colors"
                        >
                            {bookmarks.includes(`${selectedBook.id}:${selectedChapter.number}`) ? (
                                <BookmarkCheck size={20} className="text-[#a8c7fa]" />
                            ) : (
                                <Bookmark size={20} className="text-[#8d9199]" />
                            )}
                        </button>
                    </div>

                    <div className="md-surface-container p-8">
                        <div className="bible-text">
                            {selectedChapter.verses.map((v) => (
                                <span key={v.number} className="inline">
                                    <sup className="verse-number">{v.number}</sup>
                                    {v.text}{" "}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Chapter Navigation */}
                    <div className="flex justify-between mt-6 gap-4">
                        {selectedChapter.number > 1 && (
                            <button
                                onClick={() => handleChapterClick(selectedChapter.number - 1)}
                                className="md-surface-container hover:bg-[rgba(36,45,69,1)] px-4 py-2 text-sm text-[#c3c6cf]"
                            >
                                ← Capítulo {selectedChapter.number - 1}
                            </button>
                        )}
                        <div className="flex-1" />
                        {selectedChapter.number < selectedBook.chaptersCount && (
                            <button
                                onClick={() => handleChapterClick(selectedChapter.number + 1)}
                                className="md-surface-container hover:bg-[rgba(36,45,69,1)] px-4 py-2 text-sm text-[#c3c6cf]"
                            >
                                Capítulo {selectedChapter.number + 1} →
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
