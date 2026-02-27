"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { CrossReference } from "@/lib/bible/types";
import { useVisualizationData } from "@/features/visualization/useVisualizationData";
import CentralPanel from "@/features/bible-reader/CentralPanel";
import { Loader2, Sparkles } from "lucide-react";

const BibleArcVisualization = dynamic(
  () => import("@/features/visualization/BibleArcVisualization"),
  { ssr: false, loading: () => <div className="w-full h-[600px] flex items-center justify-center"><Loader2 className="animate-spin text-[#a8c7fa]" size={32} /></div> }
);

export default function HomePage() {
  const { dailyRefs, loading } = useVisualizationData();
  const [selectedRef, setSelectedRef] = useState<CrossReference | null>(null);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative">
        {/* Background gradient effects */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[rgba(168,199,250,0.06)] rounded-full blur-[120px]" />
          <div className="absolute top-20 right-1/4 w-80 h-80 bg-[rgba(223,187,222,0.05)] rounded-full blur-[100px]" />
        </div>

        <div className="max-w-[1440px] mx-auto px-6 pt-12 pb-4">
          {/* Title */}
          <div className="text-center mb-8 animate-fade-in">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Sparkles size={16} className="text-[#a8c7fa]" />
              <span className="text-xs font-medium text-[#c3c6cf] uppercase tracking-[0.2em]">
                Visualização Interativa
              </span>
              <Sparkles size={16} className="text-[#a8c7fa]" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-3 text-gradient-primary">
              Referências Cruzadas da Bíblia
            </h1>
            <p className="text-[#8d9199] max-w-xl mx-auto text-sm leading-relaxed">
              Cada arco conecta dois versículos que se referem mutuamente.
              Explore a teia de conexões que une toda a Escritura Sagrada.
            </p>
            {!loading && (
              <p className="text-xs text-[#8d9199] mt-2">
                Exibindo <span className="text-[#a8c7fa] font-semibold">{dailyRefs.length}</span> conexões selecionadas para hoje
              </p>
            )}
          </div>

          {/* Visualization */}
          {loading ? (
            <div className="w-full h-[600px] flex flex-col items-center justify-center gap-4">
              <Loader2 className="animate-spin text-[#a8c7fa]" size={40} />
              <p className="text-sm text-[#8d9199]">Carregando visualização...</p>
            </div>
          ) : (
            <div className="animate-fade-in">
              <BibleArcVisualization
                crossReferences={dailyRefs}
                onArcClick={(ref) => setSelectedRef(ref)}
              />
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      {!loading && (
        <section className="max-w-[1440px] mx-auto px-6 py-12">
          <div className="grid grid-cols-3 gap-4">
            <div className="md-surface-container p-5 text-center">
              <p className="text-2xl font-bold text-[#a8c7fa]">66</p>
              <p className="text-xs text-[#8d9199] mt-1">Livros</p>
            </div>
            <div className="md-surface-container p-5 text-center">
              <p className="text-2xl font-bold text-[#dfbbde]">{dailyRefs.length}</p>
              <p className="text-xs text-[#8d9199] mt-1">Arcos Hoje</p>
            </div>
            <div className="md-surface-container p-5 text-center">
              <p className="text-2xl font-bold text-[#bdc7dc]">10.000+</p>
              <p className="text-xs text-[#8d9199] mt-1">Referências Cruzadas</p>
            </div>
          </div>
        </section>
      )}

      {/* Central Panel */}
      <CentralPanel crossRef={selectedRef} onClose={() => setSelectedRef(null)} />
    </div>
  );
}
