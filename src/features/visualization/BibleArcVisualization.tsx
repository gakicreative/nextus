"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import * as d3 from "d3";
import { CrossReference } from "@/lib/bible/types";
import { BIBLE_BOOKS, formatReference, getBookStartPosition, getTotalVerseCount } from "@/lib/bible/utils";
import { ARC_COLORS, ARC_HOVER_COLORS, getArcColorIndex, VIZ_CONFIG } from "./constants";
import ArcTooltip from "./ArcTooltip";

interface BibleArcVisualizationProps {
    crossReferences: CrossReference[];
    onArcClick?: (ref: CrossReference) => void;
}

interface TooltipState {
    visible: boolean;
    x: number;
    y: number;
    fromLabel: string;
    toLabel: string;
}

export default function BibleArcVisualization({
    crossReferences,
    onArcClick,
}: BibleArcVisualizationProps) {
    const svgRef = useRef<SVGSVGElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [tooltip, setTooltip] = useState<TooltipState>({
        visible: false, x: 0, y: 0, fromLabel: "", toLabel: "",
    });
    const [dimensions, setDimensions] = useState({ width: 1200, height: VIZ_CONFIG.BASE_HEIGHT });

    // Resize observer
    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;
        const ro = new ResizeObserver((entries) => {
            for (const entry of entries) {
                const w = entry.contentRect.width;
                setDimensions({ width: w, height: VIZ_CONFIG.BASE_HEIGHT });
            }
        });
        ro.observe(container);
        return () => ro.disconnect();
    }, []);

    // Compute book position on the linear bar
    const getXPosition = useCallback(
        (bookId: number, chapter: number, verse: number) => {
            const totalVerses = getTotalVerseCount();
            const bookStart = getBookStartPosition(bookId);
            const book = BIBLE_BOOKS.find((b) => b.id === bookId);
            const versesPerChapter = 25; // approximate
            const offset = (chapter - 1) * versesPerChapter + (verse - 1);
            const position = (bookStart + offset) / totalVerses;
            const padding = 40;
            return padding + position * (dimensions.width - 2 * padding);
        },
        [dimensions.width]
    );

    // Draw the visualization
    useEffect(() => {
        if (!svgRef.current || crossReferences.length === 0) return;

        const svg = d3.select(svgRef.current);
        svg.selectAll("*").remove();

        const { width, height } = dimensions;
        const barY = height - VIZ_CONFIG.PADDING_BOTTOM;

        // Gradient background
        const defs = svg.append("defs");
        const bgGrad = defs.append("radialGradient").attr("id", "bg-glow");
        bgGrad.append("stop").attr("offset", "0%").attr("stop-color", "rgba(168,199,250,0.08)");
        bgGrad.append("stop").attr("offset", "100%").attr("stop-color", "rgba(0,0,0,0)");

        svg.append("rect")
            .attr("width", width)
            .attr("height", height)
            .attr("fill", "url(#bg-glow)");

        // Draw book bars at the bottom
        const totalVerses = getTotalVerseCount();
        const padding = 40;
        const barWidth = width - 2 * padding;

        const booksGroup = svg.append("g").attr("class", "books-bar");

        BIBLE_BOOKS.forEach((book) => {
            const startPos = getBookStartPosition(book.id);
            const bookWidth = (book.chaptersCount * 25) / totalVerses;
            const x = padding + (startPos / totalVerses) * barWidth;
            const w = bookWidth * barWidth;

            // Book bar
            booksGroup
                .append("rect")
                .attr("x", x)
                .attr("y", barY)
                .attr("width", Math.max(w - 0.5, 1))
                .attr("height", VIZ_CONFIG.BOOK_BAR_HEIGHT)
                .attr("fill", book.testament === "AT"
                    ? "rgba(168,199,250,0.25)"
                    : "rgba(223,187,222,0.25)"
                )
                .attr("rx", 1);

            // Book labels (only for wider books)
            if (w > 14) {
                booksGroup
                    .append("text")
                    .attr("x", x + w / 2)
                    .attr("y", barY + VIZ_CONFIG.BOOK_BAR_HEIGHT + 14)
                    .attr("text-anchor", "middle")
                    .attr("fill", book.testament === "AT" ? "#a8c7fa" : "#dfbbde")
                    .attr("font-size", VIZ_CONFIG.LABEL_FONT_SIZE)
                    .attr("font-family", "var(--font-heading)")
                    .attr("opacity", 0.7)
                    .text(book.abbrev);
            }
        });

        // Testament labels
        booksGroup
            .append("text")
            .attr("x", padding + barWidth * 0.25)
            .attr("y", barY - 8)
            .attr("text-anchor", "middle")
            .attr("fill", "#a8c7fa")
            .attr("font-size", 11)
            .attr("font-weight", 600)
            .attr("opacity", 0.5)
            .text("Antigo Testamento");

        booksGroup
            .append("text")
            .attr("x", padding + barWidth * 0.78)
            .attr("y", barY - 8)
            .attr("text-anchor", "middle")
            .attr("fill", "#dfbbde")
            .attr("font-size", 11)
            .attr("font-weight", 600)
            .attr("opacity", 0.5)
            .text("Novo Testamento");

        // Draw arcs
        const arcsGroup = svg.append("g").attr("class", "arcs");

        crossReferences.forEach((ref, i) => {
            const x1 = getXPosition(ref.from.bookId, ref.from.chapter, ref.from.verse);
            const x2 = getXPosition(ref.to.bookId, ref.to.chapter, ref.to.verse);

            if (Math.abs(x2 - x1) < 2) return; // Skip tiny arcs

            const midX = (x1 + x2) / 2;
            const arcHeight = Math.abs(x2 - x1) * 0.45;
            const colorIdx = getArcColorIndex(ref.from.bookId, ref.to.bookId);

            const path = arcsGroup
                .append("path")
                .attr(
                    "d",
                    `M ${x1} ${barY} Q ${midX} ${barY - arcHeight} ${x2} ${barY}`
                )
                .attr("fill", "none")
                .attr("stroke", ARC_COLORS[colorIdx])
                .attr("stroke-width", VIZ_CONFIG.MIN_ARC_WIDTH + Math.random() * 0.5)
                .attr("opacity", 0)
                .style("cursor", "pointer")
                .style("transition", "stroke 0.2s, stroke-width 0.2s, opacity 0.2s");

            // Staggered fade-in animation
            path
                .transition()
                .delay(i * 0.5)
                .duration(800)
                .attr("opacity", 1);

            // Invisible wider path for hover detection
            const hitArea = arcsGroup
                .append("path")
                .attr(
                    "d",
                    `M ${x1} ${barY} Q ${midX} ${barY - arcHeight} ${x2} ${barY}`
                )
                .attr("fill", "none")
                .attr("stroke", "transparent")
                .attr("stroke-width", 8)
                .style("cursor", "pointer");

            hitArea
                .on("mouseenter", function (event: MouseEvent) {
                    path
                        .attr("stroke", ARC_HOVER_COLORS[colorIdx])
                        .attr("stroke-width", 2)
                        .attr("opacity", 1);

                    const fromLabel = formatReference(ref.from.bookId, ref.from.chapter, ref.from.verse);
                    const toLabel = formatReference(ref.to.bookId, ref.to.chapter, ref.to.verse);
                    setTooltip({
                        visible: true,
                        x: event.clientX,
                        y: event.clientY,
                        fromLabel,
                        toLabel,
                    });
                })
                .on("mousemove", function (event: MouseEvent) {
                    setTooltip((prev) => ({
                        ...prev,
                        x: event.clientX,
                        y: event.clientY,
                    }));
                })
                .on("mouseleave", function () {
                    path
                        .attr("stroke", ARC_COLORS[colorIdx])
                        .attr("stroke-width", VIZ_CONFIG.MIN_ARC_WIDTH + Math.random() * 0.5)
                        .attr("opacity", 1);

                    setTooltip((prev) => ({ ...prev, visible: false }));
                })
                .on("click", function () {
                    onArcClick?.(ref);
                });
        });

    }, [crossReferences, dimensions, getXPosition, onArcClick]);

    return (
        <div ref={containerRef} className="relative w-full">
            <svg
                ref={svgRef}
                width={dimensions.width}
                height={dimensions.height}
                className="w-full"
                style={{ overflow: "visible" }}
            />
            <ArcTooltip {...tooltip} />
        </div>
    );
}
