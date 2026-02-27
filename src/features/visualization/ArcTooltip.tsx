"use client";

interface ArcTooltipProps {
    visible: boolean;
    x: number;
    y: number;
    fromLabel: string;
    toLabel: string;
}

export default function ArcTooltip({ visible, x, y, fromLabel, toLabel }: ArcTooltipProps) {
    if (!visible) return null;

    return (
        <div
            className="fixed pointer-events-none z-[100] animate-fade-in"
            style={{
                left: x + 12,
                top: y - 40,
            }}
        >
            <div className="md-surface-container px-4 py-2.5 shadow-2xl max-w-[320px]">
                <div className="flex items-center gap-2 text-sm">
                    <span className="text-[#a8c7fa] font-semibold whitespace-nowrap">{fromLabel}</span>
                    <span className="text-[#bdc7dc]">→</span>
                    <span className="text-[#dfbbde] font-semibold whitespace-nowrap">{toLabel}</span>
                </div>
                <p className="text-[10px] text-[#8d9199] mt-1">Clique para explorar</p>
            </div>
        </div>
    );
}
