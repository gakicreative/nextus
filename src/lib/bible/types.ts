// ============================================
// Core Bible Types - Portable across platforms
// ============================================

export interface BibleVerse {
    number: number;
    text: string;
}

export interface BibleChapter {
    number: number;
    verses: BibleVerse[];
}

export interface BibleBook {
    id: number;
    abbrev: string;
    name: string;
    testament: "AT" | "NT";
    chapters: BibleChapter[];
}

export interface VerseReference {
    bookId: number;
    chapter: number;
    verse: number;
}

export interface CrossReference {
    from: VerseReference;
    to: VerseReference;
}

export interface ResolvedCrossReference extends CrossReference {
    fromText?: string;
    toText?: string;
    fromLabel: string;
    toLabel: string;
}

export interface DailyVerseData {
    reference: VerseReference;
    label: string;
    text: string;
    crossReferences: ResolvedCrossReference[];
}

export interface BookMeta {
    id: number;
    abbrev: string;
    name: string;
    testament: "AT" | "NT";
    chaptersCount: number;
    color: string;
}

export type Testament = "AT" | "NT";
