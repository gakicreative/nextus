// ============================================
// Verse Lookup Engine - Portable
// ============================================

import { BibleBook, BibleChapter, BibleVerse } from "./types";

let bibleDataCache: BibleBook[] | null = null;

/** Load Bible text data */
export async function loadBibleData(): Promise<BibleBook[]> {
    if (bibleDataCache) return bibleDataCache;
    const data = await import("@/data/bible-pt.json");
    bibleDataCache = data.default as BibleBook[];
    return bibleDataCache;
}

/** Get a specific book */
export function getBook(books: BibleBook[], bookId: number): BibleBook | undefined {
    return books.find((b) => b.id === bookId);
}

/** Get a specific chapter */
export function getChapter(
    books: BibleBook[],
    bookId: number,
    chapterNum: number
): BibleChapter | undefined {
    const book = getBook(books, bookId);
    return book?.chapters.find((c) => c.number === chapterNum);
}

/** Get a specific verse */
export function getVerse(
    books: BibleBook[],
    bookId: number,
    chapterNum: number,
    verseNum: number
): BibleVerse | undefined {
    const chapter = getChapter(books, bookId, chapterNum);
    return chapter?.verses.find((v) => v.number === verseNum);
}

/** Get verse text (synchronous, returns undefined if data not loaded) */
export function getVerseText(
    bookId: number,
    chapter: number,
    verse: number
): string | undefined {
    if (!bibleDataCache) return undefined;
    const v = getVerse(bibleDataCache, bookId, chapter, verse);
    return v?.text;
}

/** Search verses by text */
export function searchVerses(
    books: BibleBook[],
    query: string
): Array<{ bookId: number; chapter: number; verse: number; text: string }> {
    const results: Array<{ bookId: number; chapter: number; verse: number; text: string }> = [];
    const lowerQuery = query.toLowerCase();

    for (const book of books) {
        for (const chapter of book.chapters) {
            for (const verse of chapter.verses) {
                if (verse.text.toLowerCase().includes(lowerQuery)) {
                    results.push({
                        bookId: book.id,
                        chapter: chapter.number,
                        verse: verse.number,
                        text: verse.text,
                    });
                }
                if (results.length >= 100) return results;
            }
        }
    }
    return results;
}
