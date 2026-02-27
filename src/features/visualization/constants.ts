// Visualization constants for D3 arc rendering

/** Colors for arcs based on distance between books */
export const ARC_COLORS = [
    "rgba(168, 199, 250, 0.4)",  // primary - short distance
    "rgba(213, 227, 255, 0.35)", // on primary container
    "rgba(189, 199, 220, 0.3)",  // secondary
    "rgba(223, 187, 222, 0.3)",  // tertiary
    "rgba(141, 145, 153, 0.3)",  // outline
    "rgba(168, 199, 250, 0.35)", // primary - medium distance
    "rgba(252, 215, 250, 0.3)",  // on tertiary container
    "rgba(226, 226, 233, 0.3)",  // on surface
    "rgba(217, 227, 249, 0.25)", // on secondary container
    "rgba(195, 198, 207, 0.3)",  // on surface variant
];

export const ARC_HOVER_COLORS = [
    "rgba(168, 199, 250, 0.9)",
    "rgba(213, 227, 255, 0.85)",
    "rgba(189, 199, 220, 0.8)",
    "rgba(223, 187, 222, 0.8)",
    "rgba(141, 145, 153, 0.8)",
    "rgba(168, 199, 250, 0.9)",
    "rgba(252, 215, 250, 0.8)",
    "rgba(226, 226, 233, 0.8)",
    "rgba(217, 227, 249, 0.8)",
    "rgba(195, 198, 207, 0.8)",
];

/** Get color index based on the distance between two book IDs */
export function getArcColorIndex(fromBookId: number, toBookId: number): number {
    const distance = Math.abs(toBookId - fromBookId);
    return Math.min(Math.floor(distance / 7), ARC_COLORS.length - 1);
}

/** Layout dimensions */
export const VIZ_CONFIG = {
    BASE_HEIGHT: 600,
    BOOK_BAR_HEIGHT: 40,
    PADDING_TOP: 20,
    PADDING_BOTTOM: 60,
    LABEL_FONT_SIZE: 9,
    MIN_ARC_WIDTH: 0.3,
    MAX_ARC_WIDTH: 1.5,
};
