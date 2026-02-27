// ============================================
// Daily Random - Date-seeded random selections
// ============================================

import { CrossReference, DailyVerseData } from "./types";
import { getRandomSubset, resolveCrossReference } from "./cross-references";
import { formatReference, BIBLE_BOOKS } from "./utils";
import { getVerseText } from "./verse-lookup";

/** Get a date-based seed (same value throughout the entire day) */
export function getDailySeed(): number {
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
    let hash = 0;
    for (let i = 0; i < dateStr.length; i++) {
        const char = dateStr.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash);
}

/** Get daily arc count (between 30 and 1000) */
export function getDailyArcCount(seed: number): number {
    // Use seed to get a value between 30 and 1000
    const s = ((seed * 1664525 + 1013904223) & 0xffffffff) >>> 0;
    return 30 + Math.floor((s / 0xffffffff) * 970);
}

/** Get today's random cross-references for the visualization */
export function getDailyCrossReferences(allRefs: CrossReference[]): CrossReference[] {
    const seed = getDailySeed();
    const count = getDailyArcCount(seed);
    return getRandomSubset(allRefs, count, seed);
}

/** Get today's verse of the day */
export function getDailyVerse(allRefs: CrossReference[]): DailyVerseData {
    const seed = getDailySeed();

    // Pick a verse from available books with text
    const booksWithText = [1, 2, 19, 43, 45, 66]; // Gn, Êx, Sl, Jo, Rm, Ap
    const bookIndex = seed % booksWithText.length;
    const bookId = booksWithText[bookIndex];
    const book = BIBLE_BOOKS.find((b) => b.id === bookId)!;

    // Pick chapter and verse using seed
    const s1 = ((seed * 1664525 + 1013904223) & 0xffffffff) >>> 0;
    const chapter = 1 + (s1 % book.chaptersCount);
    const s2 = ((s1 * 1664525 + 1013904223) & 0xffffffff) >>> 0;
    const verse = 1 + (s2 % 20); // Most chapters have at least 20 verses

    const text = getVerseText(bookId, chapter, verse) || "Busque a sabedoria do Senhor.";
    const label = formatReference(bookId, chapter, verse);

    // Get cross-references for this verse
    const relatedRefs = allRefs
        .filter(
            (r) =>
                (r.from.bookId === bookId && r.from.chapter === chapter && r.from.verse === verse) ||
                (r.to.bookId === bookId && r.to.chapter === chapter && r.to.verse === verse)
        )
        .slice(0, 10)
        .map(resolveCrossReference);

    return {
        reference: { bookId, chapter, verse },
        label,
        text,
        crossReferences: relatedRefs,
    };
}
