"use client";

import React, { useState, useMemo, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import PageContainer from "@/components/layout/PageContainer";
import Link from "next/link";
import CityCard from "@/components/ui/CityCard";
import FilterBar from "@/components/ui/FilterBar";
import {
  cities,
  cityZoneLabels,
  cityZoneColors,
  citySizeLabels,
  citySpecializationLabels,
  cityFactionIds,
  cityFactionLabels,
  cityFactionColors,
  CityZone,
  CitySize,
  CitySpecialization,
} from "@/data/cities";
import { Religion, religionLabels, religionColors } from "@/data/types";

const cityZones: CityZone[] = ["lower", "middle", "special"];
const citySizes: CitySize[] = ["hive", "large", "city", "small", "outpost"];
const citySpecs: CitySpecialization[] = [
  "capital",
  "fortress",
  "bastion",
  "trade",
  "resource",
  "industrial",
  "none",
];
const cityReligions: Religion[] = [
  "yehudimism",
  "ezibtu",
  "rishtu",
  "atheism",
  "echo_worship",
  "silence_cult",
  "forest_collective",
  "lamashtu_cult",
];

function CitiesContent() {
  const searchParams = useSearchParams();
  const highlightId = searchParams.get("highlight");

  const [selectedZone, setSelectedZone] = useState<CityZone | "all">("all");
  const [selectedSize, setSelectedSize] = useState<CitySize | "all">("all");
  const [selectedSpec, setSelectedSpec] = useState<CitySpecialization | "all">("all");
  const [selectedFaction, setSelectedFaction] = useState<string>("all");
  const [selectedReligion, setSelectedReligion] = useState<Religion | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const query = searchQuery.trim().toLowerCase();

  const filtered = useMemo(() => {
    return cities.filter((c) => {
      if (query && !c.name.replaceAll("́","").toLowerCase().includes(query.replaceAll("́",""))) return false;
      if (selectedZone !== "all" && c.zone !== selectedZone) return false;
      if (selectedSize !== "all" && c.size !== selectedSize) return false;
      if (selectedSpec !== "all" && !c.specialization.includes(selectedSpec)) return false;
      if (selectedFaction !== "all" && c.factionId !== selectedFaction) return false;
      if (selectedReligion !== "all" && !c.religions.some(r => r.religion === selectedReligion && r.percent > 0)) return false;
      return true;
    });
  }, [query, selectedZone, selectedSize, selectedSpec, selectedFaction, selectedReligion]);

  const hasFilters =
    query !== "" ||
    selectedZone !== "all" ||
    selectedSize !== "all" ||
    selectedSpec !== "all" ||
    selectedFaction !== "all" ||
    selectedReligion !== "all";

  const scrollToCity = useCallback((cityId: string) => {
    const el = document.getElementById(`city-${cityId}`);
    if (el) {
      el.scrollIntoView({ behavior: "instant", block: "start" });
      setHighlightedId(cityId);
      setTimeout(() => setHighlightedId(null), 6000);
    }
  }, []);

  useEffect(() => {
    if (highlightId) {
      const timer = setTimeout(() => scrollToCity(highlightId), 300);
      return () => clearTimeout(timer);
    }
  }, [highlightId, scrollToCity]);

  function resetFilters() {
    setSearchQuery("");
    setSelectedZone("all");
    setSelectedSize("all");
    setSelectedSpec("all");
    setSelectedFaction("all");
    setSelectedReligion("all");
  }

  return (
    <PageContainer
      title="Города"
      subtitle={`${cities.length} поселения с табличными данными. Убеждения жителей и уровень религиозности — разные показатели.`}
    >
      <details className="mb-5">
        <summary>Таткабат и Сарта · города ЕВА без подтверждённых показателей</summary>
        <p>Таткабат — столица в укреплённом бункере. Сарта — город-крепость в бывшей сельскохозяйственной и промышленной секции. Соответствие двух номерных записей этим городам не установлено.</p>
        <Link className="index-link" href="/archive/military#eva-cities">Читать о городах ЕВА →</Link>
      </details>
      <div className="space-y-4 mb-8">
        {/* Search */}
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
          >
            <circle cx="7" cy="7" r="5" stroke="#737373" strokeWidth="1.5" />
            <path d="M11 11L14 14" stroke="#737373" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            placeholder="Поиск по названию..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-8 py-2.5 rounded-lg font-mono text-[12px] text-tower-text bg-tower-surface border border-tower-border placeholder:text-tower-muted/40 focus:outline-none focus:border-tower-rust/40 focus:shadow-[0_0_12px_rgba(139,69,19,0.1)] transition-all duration-200"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-tower-muted/40 hover:text-tower-muted transition-colors cursor-pointer bg-transparent border-none p-0"
            >
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          )}
        </div>

        <FilterBar
          label="Зона"
          items={cityZones}
          labels={cityZoneLabels}
          selected={selectedZone}
          onSelect={(v) => setSelectedZone(v as CityZone | "all")}
          colorFn={(v) => cityZoneColors[v as CityZone] ?? "#94a3b8"}
        />

        <FilterBar
          label="Размер"
          items={citySizes}
          labels={citySizeLabels}
          selected={selectedSize}
          onSelect={(v) => setSelectedSize(v as CitySize | "all")}
        />

        <FilterBar
          label="Специализация"
          items={citySpecs}
          labels={citySpecializationLabels}
          selected={selectedSpec}
          onSelect={(v) => setSelectedSpec(v as CitySpecialization | "all")}
        />

        <FilterBar
          label="Фракция"
          items={cityFactionIds}
          labels={cityFactionLabels}
          selected={selectedFaction}
          onSelect={(v) => setSelectedFaction(v)}
          colorFn={(v) => cityFactionColors[v] ?? "#94a3b8"}
        />

        <FilterBar
          label="Убеждения жителей"
          items={cityReligions}
          labels={religionLabels}
          selected={selectedReligion}
          onSelect={(v) => setSelectedReligion(v as Religion | "all")}
          colorFn={(v) => religionColors[v as Religion] ?? "#94a3b8"}
        />

        {hasFilters && (
          <button
            onClick={resetFilters}
            className="text-[11px] font-mono text-tower-rust/70 hover:text-tower-rust transition-colors cursor-pointer bg-transparent border-none p-0"
          >
            Сбросить фильтры
          </button>
        )}
      </div>

      {hasFilters && (
        <p className="text-tower-muted text-xs font-mono mb-4 m-0">
          Найдено: {filtered.length} из {cities.length}
        </p>
      )}

      {/* Cities grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((city) => (
          <CityCard
            key={city.id}
            city={city}
            highlighted={highlightedId === city.id}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <p className="text-tower-muted text-sm font-mono m-0">
            Нет городов, соответствующих фильтрам.
          </p>
          <button
            onClick={resetFilters}
            className="text-tower-rust text-xs font-mono mt-2 hover:underline cursor-pointer bg-transparent border-none p-0"
          >
            Сбросить фильтры
          </button>
        </div>
      )}
    </PageContainer>
  );
}

export default function CitiesPage() {
  return (
    <Suspense>
      <CitiesContent />
    </Suspense>
  );
}
