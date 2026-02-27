"use client";

import { useState, useEffect } from "react";
import { CrossReference } from "@/lib/bible/types";
import { loadCrossReferences, getDailyCrossReferences } from "@/lib/bible";
import { loadBibleData } from "@/lib/bible/verse-lookup";

export function useVisualizationData() {
    const [allRefs, setAllRefs] = useState<CrossReference[]>([]);
    const [dailyRefs, setDailyRefs] = useState<CrossReference[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            try {
                const [refs] = await Promise.all([
                    loadCrossReferences(),
                    loadBibleData(),
                ]);
                setAllRefs(refs);
                const daily = getDailyCrossReferences(refs);
                setDailyRefs(daily);
            } catch (err) {
                console.error("Failed to load visualization data:", err);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, []);

    return { allRefs, dailyRefs, loading };
}
