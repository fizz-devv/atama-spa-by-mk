"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Clock, Sparkles } from "lucide-react";
import { SERVICE_CATEGORIES, SPA_INFO } from "@/data/spa";

export function SoinsCatalog() {
  const [activeId, setActiveId] = useState<string>("all");

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash && SERVICE_CATEGORIES.some((cat) => cat.id === hash)) {
        setActiveId(hash);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const visibleCategories =
    activeId === "all"
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((cat) => cat.id === activeId);

  return (
    <div>
      {/* Barre de filtres par catégorie */}
      <div
        role="tablist"
        aria-label="Filtrer par catégorie de soin"
        className="flex flex-wrap gap-2 border-b border-[#E5D9CA] pb-6"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeId === "all"}
          onClick={() => setActiveId("all")}
          className={`rounded-full px-4 py-2 text-xs font-medium tracking-[0.04em] transition-colors ${
            activeId === "all"
              ? "bg-[#9E513A] text-[#FFFDF9]"
              : "border border-[#E5D9CA] bg-[#FFFDF9] text-[#695D56] hover:border-[#C98B74] hover:text-[#231C18]"
          }`}
        >
          Tout voir (27)
        </button>

        {SERVICE_CATEGORIES.map((category) => {
          const isSelected = activeId === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(category.id)}
              className={`rounded-full px-4 py-2 text-xs font-medium tracking-[0.04em] transition-colors ${
                isSelected
                  ? "bg-[#9E513A] text-[#FFFDF9]"
                  : "border border-[#E5D9CA] bg-[#FFFDF9] text-[#695D56] hover:border-[#C98B74] hover:text-[#231C18]"
              }`}
            >
              {category.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Liste des catégories & prestations */}
      <div className="mt-10 space-y-12">
        {visibleCategories.map((category) => (
          <section
            key={category.id}
            id={category.id}
            aria-labelledby={`heading-${category.id}`}
            className="scroll-mt-28 rounded-3xl border border-[#E5D9CA] bg-[#FFFDF9] p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-[#E5D9CA] pb-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                {category.subtitle && (
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9E513A]">
                    {category.subtitle}
                  </p>
                )}
                <h2
                  id={`heading-${category.id}`}
                  className="mt-1 font-editorial text-3xl font-medium text-[#231C18] sm:text-4xl"
                >
                  {category.title}
                </h2>
                {category.description && (
                  <p className="mt-3 text-sm leading-relaxed text-[#695D56]">
                    {category.description}
                  </p>
                )}
                {(category.notices || category.practitionerNote) && (
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {category.notices?.map((notice) => (
                      <span
                        key={notice}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#F0E8DD] px-3 py-1 text-xs font-medium text-[#231C18]"
                      >
                        <Sparkles
                          className="h-3 w-3 text-[#9E513A]"
                          aria-hidden="true"
                        />
                        {notice}
                      </span>
                    ))}
                    {category.practitionerNote && (
                      <span className="rounded-full border border-[#E5D9CA] px-3 py-1 text-xs text-[#695D56]">
                        {category.practitionerNote}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <a
                href={SPA_INFO.planityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#9E513A] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.11em] text-[#FFFDF9] transition-colors hover:bg-[#823F2B]"
              >
                Réserver sur Planity
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <ul className="divide-y divide-[#E5D9CA]/80">
              {category.items.map((item) => (
                <li
                  key={`${category.id}-${item.name}`}
                  className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-start sm:gap-8"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-sans text-base font-medium text-[#231C18]">
                        {item.name}
                      </h3>
                      {item.badge && (
                        <span className="rounded-full bg-[#FAF6F0] px-2.5 py-0.5 text-[11px] font-medium text-[#9E513A] ring-1 ring-[#E5D9CA]">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#695D56]">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock
                          className="h-3.5 w-3.5 text-[#B48D6C]"
                          aria-hidden="true"
                        />
                        {item.careDuration
                          ? `Soin ${item.careDuration} · ${item.planitySlot}`
                          : item.planitySlot}
                      </span>
                      {item.practitioner && (
                        <span>Praticienne : {item.practitioner}</span>
                      )}
                    </div>

                    {item.description && (
                      <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#695D56]">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <span className="font-editorial text-2xl font-semibold whitespace-nowrap text-[#231C18]">
                      {item.price}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
