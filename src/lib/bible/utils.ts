// ============================================
// Bible Utility Functions - Portable
// ============================================

import { BookMeta } from "./types";

/** All 66 books of the Bible with metadata */
export const BIBLE_BOOKS: BookMeta[] = [
    // Antigo Testamento (39 livros)
    { id: 1, abbrev: "Gn", name: "Gênesis", testament: "AT", chaptersCount: 50, color: "#4ade80" },
    { id: 2, abbrev: "Êx", name: "Êxodo", testament: "AT", chaptersCount: 40, color: "#34d399" },
    { id: 3, abbrev: "Lv", name: "Levítico", testament: "AT", chaptersCount: 27, color: "#2dd4bf" },
    { id: 4, abbrev: "Nm", name: "Números", testament: "AT", chaptersCount: 36, color: "#22d3ee" },
    { id: 5, abbrev: "Dt", name: "Deuteronômio", testament: "AT", chaptersCount: 34, color: "#38bdf8" },
    { id: 6, abbrev: "Js", name: "Josué", testament: "AT", chaptersCount: 24, color: "#60a5fa" },
    { id: 7, abbrev: "Jz", name: "Juízes", testament: "AT", chaptersCount: 21, color: "#818cf8" },
    { id: 8, abbrev: "Rt", name: "Rute", testament: "AT", chaptersCount: 4, color: "#a78bfa" },
    { id: 9, abbrev: "1Sm", name: "1 Samuel", testament: "AT", chaptersCount: 31, color: "#c084fc" },
    { id: 10, abbrev: "2Sm", name: "2 Samuel", testament: "AT", chaptersCount: 24, color: "#e879f9" },
    { id: 11, abbrev: "1Rs", name: "1 Reis", testament: "AT", chaptersCount: 22, color: "#f472b6" },
    { id: 12, abbrev: "2Rs", name: "2 Reis", testament: "AT", chaptersCount: 25, color: "#fb7185" },
    { id: 13, abbrev: "1Cr", name: "1 Crônicas", testament: "AT", chaptersCount: 29, color: "#f87171" },
    { id: 14, abbrev: "2Cr", name: "2 Crônicas", testament: "AT", chaptersCount: 36, color: "#fb923c" },
    { id: 15, abbrev: "Ed", name: "Esdras", testament: "AT", chaptersCount: 10, color: "#fbbf24" },
    { id: 16, abbrev: "Ne", name: "Neemias", testament: "AT", chaptersCount: 13, color: "#facc15" },
    { id: 17, abbrev: "Et", name: "Ester", testament: "AT", chaptersCount: 10, color: "#a3e635" },
    { id: 18, abbrev: "Jó", name: "Jó", testament: "AT", chaptersCount: 42, color: "#4ade80" },
    { id: 19, abbrev: "Sl", name: "Salmos", testament: "AT", chaptersCount: 150, color: "#34d399" },
    { id: 20, abbrev: "Pv", name: "Provérbios", testament: "AT", chaptersCount: 31, color: "#2dd4bf" },
    { id: 21, abbrev: "Ec", name: "Eclesiastes", testament: "AT", chaptersCount: 12, color: "#22d3ee" },
    { id: 22, abbrev: "Ct", name: "Cânticos", testament: "AT", chaptersCount: 8, color: "#38bdf8" },
    { id: 23, abbrev: "Is", name: "Isaías", testament: "AT", chaptersCount: 66, color: "#60a5fa" },
    { id: 24, abbrev: "Jr", name: "Jeremias", testament: "AT", chaptersCount: 52, color: "#818cf8" },
    { id: 25, abbrev: "Lm", name: "Lamentações", testament: "AT", chaptersCount: 5, color: "#a78bfa" },
    { id: 26, abbrev: "Ez", name: "Ezequiel", testament: "AT", chaptersCount: 48, color: "#c084fc" },
    { id: 27, abbrev: "Dn", name: "Daniel", testament: "AT", chaptersCount: 12, color: "#e879f9" },
    { id: 28, abbrev: "Os", name: "Oséias", testament: "AT", chaptersCount: 14, color: "#f472b6" },
    { id: 29, abbrev: "Jl", name: "Joel", testament: "AT", chaptersCount: 3, color: "#fb7185" },
    { id: 30, abbrev: "Am", name: "Amós", testament: "AT", chaptersCount: 9, color: "#f87171" },
    { id: 31, abbrev: "Ob", name: "Obadias", testament: "AT", chaptersCount: 1, color: "#fb923c" },
    { id: 32, abbrev: "Jn", name: "Jonas", testament: "AT", chaptersCount: 4, color: "#fbbf24" },
    { id: 33, abbrev: "Mq", name: "Miquéias", testament: "AT", chaptersCount: 7, color: "#facc15" },
    { id: 34, abbrev: "Na", name: "Naum", testament: "AT", chaptersCount: 3, color: "#a3e635" },
    { id: 35, abbrev: "Hc", name: "Habacuque", testament: "AT", chaptersCount: 3, color: "#4ade80" },
    { id: 36, abbrev: "Sf", name: "Sofonias", testament: "AT", chaptersCount: 3, color: "#34d399" },
    { id: 37, abbrev: "Ag", name: "Ageu", testament: "AT", chaptersCount: 2, color: "#2dd4bf" },
    { id: 38, abbrev: "Zc", name: "Zacarias", testament: "AT", chaptersCount: 14, color: "#22d3ee" },
    { id: 39, abbrev: "Ml", name: "Malaquias", testament: "AT", chaptersCount: 4, color: "#38bdf8" },
    // Novo Testamento (27 livros)
    { id: 40, abbrev: "Mt", name: "Mateus", testament: "NT", chaptersCount: 28, color: "#f59e0b" },
    { id: 41, abbrev: "Mc", name: "Marcos", testament: "NT", chaptersCount: 16, color: "#f97316" },
    { id: 42, abbrev: "Lc", name: "Lucas", testament: "NT", chaptersCount: 24, color: "#ef4444" },
    { id: 43, abbrev: "Jo", name: "João", testament: "NT", chaptersCount: 21, color: "#dc2626" },
    { id: 44, abbrev: "At", name: "Atos", testament: "NT", chaptersCount: 28, color: "#e11d48" },
    { id: 45, abbrev: "Rm", name: "Romanos", testament: "NT", chaptersCount: 16, color: "#db2777" },
    { id: 46, abbrev: "1Co", name: "1 Coríntios", testament: "NT", chaptersCount: 16, color: "#c026d3" },
    { id: 47, abbrev: "2Co", name: "2 Coríntios", testament: "NT", chaptersCount: 13, color: "#9333ea" },
    { id: 48, abbrev: "Gl", name: "Gálatas", testament: "NT", chaptersCount: 6, color: "#7c3aed" },
    { id: 49, abbrev: "Ef", name: "Efésios", testament: "NT", chaptersCount: 6, color: "#6366f1" },
    { id: 50, abbrev: "Fp", name: "Filipenses", testament: "NT", chaptersCount: 4, color: "#4f46e5" },
    { id: 51, abbrev: "Cl", name: "Colossenses", testament: "NT", chaptersCount: 4, color: "#4338ca" },
    { id: 52, abbrev: "1Ts", name: "1 Tessalonicenses", testament: "NT", chaptersCount: 5, color: "#3b82f6" },
    { id: 53, abbrev: "2Ts", name: "2 Tessalonicenses", testament: "NT", chaptersCount: 3, color: "#2563eb" },
    { id: 54, abbrev: "1Tm", name: "1 Timóteo", testament: "NT", chaptersCount: 6, color: "#1d4ed8" },
    { id: 55, abbrev: "2Tm", name: "2 Timóteo", testament: "NT", chaptersCount: 4, color: "#0ea5e9" },
    { id: 56, abbrev: "Tt", name: "Tito", testament: "NT", chaptersCount: 3, color: "#06b6d4" },
    { id: 57, abbrev: "Fm", name: "Filemom", testament: "NT", chaptersCount: 1, color: "#14b8a6" },
    { id: 58, abbrev: "Hb", name: "Hebreus", testament: "NT", chaptersCount: 13, color: "#10b981" },
    { id: 59, abbrev: "Tg", name: "Tiago", testament: "NT", chaptersCount: 5, color: "#22c55e" },
    { id: 60, abbrev: "1Pe", name: "1 Pedro", testament: "NT", chaptersCount: 5, color: "#84cc16" },
    { id: 61, abbrev: "2Pe", name: "2 Pedro", testament: "NT", chaptersCount: 3, color: "#eab308" },
    { id: 62, abbrev: "1Jo", name: "1 João", testament: "NT", chaptersCount: 5, color: "#f59e0b" },
    { id: 63, abbrev: "2Jo", name: "2 João", testament: "NT", chaptersCount: 1, color: "#f97316" },
    { id: 64, abbrev: "3Jo", name: "3 João", testament: "NT", chaptersCount: 1, color: "#ef4444" },
    { id: 65, abbrev: "Jd", name: "Judas", testament: "NT", chaptersCount: 1, color: "#dc2626" },
    { id: 66, abbrev: "Ap", name: "Apocalipse", testament: "NT", chaptersCount: 22, color: "#e11d48" },
];

/** Get a book by its numeric ID (1-66) */
export function getBookById(id: number): BookMeta | undefined {
    return BIBLE_BOOKS.find((b) => b.id === id);
}

/** Get a book by its abbreviation */
export function getBookByAbbrev(abbrev: string): BookMeta | undefined {
    return BIBLE_BOOKS.find((b) => b.abbrev === abbrev);
}

/** Format a verse reference as a human-readable label */
export function formatReference(bookId: number, chapter: number, verse: number): string {
    const book = getBookById(bookId);
    if (!book) return `Livro ${bookId} ${chapter}:${verse}`;
    return `${book.name} ${chapter}:${verse}`;
}

/** Get the total number of verses before a given book (approximate, for positioning) */
export function getBookStartPosition(bookId: number): number {
    // Approximate cumulative verse counts for positioning arcs
    const cumulativeVerses: Record<number, number> = {};
    let total = 0;
    for (const book of BIBLE_BOOKS) {
        cumulativeVerses[book.id] = total;
        // Rough average: 25 verses per chapter
        total += book.chaptersCount * 25;
    }
    return cumulativeVerses[bookId] || 0;
}

/** Get total Bible verse count (approximate) */
export function getTotalVerseCount(): number {
    return BIBLE_BOOKS.reduce((sum, b) => sum + b.chaptersCount * 25, 0);
}

/** Get testament label */
export function getTestamentLabel(testament: "AT" | "NT"): string {
    return testament === "AT" ? "Antigo Testamento" : "Novo Testamento";
}
