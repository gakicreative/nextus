// ============================================
// Cross-References Engine - Portable
// ============================================

import { CrossReference, ResolvedCrossReference, VerseReference } from "./types";
import { formatReference } from "./utils";
import { getVerseText } from "./verse-lookup";

let crossRefsCache: CrossReference[] | null = null;

/** Load cross-references data */
export async function loadCrossReferences(): Promise<CrossReference[]> {
    if (crossRefsCache) return crossRefsCache;
    const data = await import("@/data/cross-references.json");
    crossRefsCache = data.default as CrossReference[];
    return crossRefsCache;
}

/** Get all cross-references for a given verse */
export function getCrossReferencesForVerse(
    refs: CrossReference[],
    bookId: number,
    chapter: number,
    verse: number
): CrossReference[] {
    return refs.filter(
        (r) =>
            (r.from.bookId === bookId && r.from.chapter === chapter && r.from.verse === verse) ||
            (r.to.bookId === bookId && r.to.chapter === chapter && r.to.verse === verse)
    );
}

/** Get cross-references involving a specific book */
export function getCrossReferencesForBook(
    refs: CrossReference[],
    bookId: number
): CrossReference[] {
    return refs.filter((r) => r.from.bookId === bookId || r.to.bookId === bookId);
}

/** Resolve a cross-reference with text and labels */
export function resolveCrossReference(ref: CrossReference): ResolvedCrossReference {
    return {
        ...ref,
        fromText: getVerseText(ref.from.bookId, ref.from.chapter, ref.from.verse),
        toText: getVerseText(ref.to.bookId, ref.to.chapter, ref.to.verse),
        fromLabel: formatReference(ref.from.bookId, ref.from.chapter, ref.from.verse),
        toLabel: formatReference(ref.to.bookId, ref.to.chapter, ref.to.verse),
    };
}

/** Get a subset of cross-references for display */
export function getRandomSubset(
    refs: CrossReference[],
    count: number,
    seed: number
): CrossReference[] {
    const shuffled = [...refs];
    // Seeded Fisher-Yates shuffle
    let s = seed;
    const next = () => {
        s = (s * 1664525 + 1013904223) & 0xffffffff;
        return (s >>> 0) / 0xffffffff;
    };
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, Math.min(count, shuffled.length));
}
