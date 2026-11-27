import { useMemo } from "react";
import { useCmsSection } from "@/lib/use-cms";
import { useLanguage } from "@/lib/language-context";
import { getSafeHref, getSafeMediaUrl } from "@/lib/safe-url";
import { ExternalLink, Building2 } from "lucide-react";

export interface LogoItem {
  id: string | number;
  name: string;
  category?: string;
  imageUrl: string;
  linkUrl?: string;
  active?: boolean;
  order?: number;
}

export interface LogoSliderData {
  sectionLabel?: string;
  sectionTitle?: string;
  speedSeconds?: number;
  pauseOnHover?: boolean;
  showNames?: boolean;
  items?: LogoItem[];
}

export function InfiniteLogoSlider() {
  const { data: cmsData } = useCmsSection<LogoSliderData>("logos");
  const { language, t } = useLanguage();

  const activeItems = useMemo(() => {
    if (cmsData && Array.isArray(cmsData.items) && cmsData.items.length > 0) {
      return cmsData.items
        .filter((item) => item.active !== false)
        .sort((a, b) => (a.order || 0) - (b.order || 0));
    }
    return [];
  }, [cmsData]);

  const duplicatedItems = useMemo(() => {
    if (activeItems.length === 0) return [];
    let list = [...activeItems];
    while (list.length < 10) {
      list = [...list, ...activeItems];
    }
    return [...list, ...list];
  }, [activeItems]);

  const speedSeconds = cmsData?.speedSeconds || 28;
  const pauseOnHover = cmsData?.pauseOnHover !== false;
  const showNames = cmsData?.showNames !== false;

  const label = useMemo(() => {
    if (language !== "id") {
      return t("logos.section_label");
    }
    return cmsData?.sectionLabel || t("logos.section_label");
  }, [language, cmsData?.sectionLabel, t]);

  const sectionTitle = useMemo(() => {
    if (language !== "id") {
      return t("logos.section_title");
    }
    return cmsData?.sectionTitle || t("logos.section_title");
  }, [language, cmsData?.sectionTitle, t]);

  const getLocalizedItem = (item: LogoItem) => {
    if (language === "id") {
      return { name: item.name, category: item.category };
    }

    const cleanName = (item.name || "").trim().toLowerCase();
    const cleanCat = (item.category || "").trim().toLowerCase();

    let name = item.name;
    let category = item.category;

    if (cleanCat.includes("universitas")) {
      category = language === "de" ? "Universität" : "University";
    } else if (cleanCat.includes("alumni")) {
      category = language === "de" ? "Alumni-Netzwerk" : "Alumni Network";
    } else if (cleanCat.includes("perusahaan")) {
      category = language === "de" ? "Ausbildungsbetriebe" : "Training Companies";
    } else if (cleanCat.includes("klinik & hotel") || cleanCat.includes("klinik")) {
      category = language === "de" ? "Kliniken & Hotellerie" : "Clinics & Hospitality";
    } else if (cleanCat.includes("kurikulum") || cleanCat.includes("ujian")) {
      category = language === "de" ? "Prüfungsvorbereitung" : "Exam Preparation";
    } else if (cleanCat.includes("fsj") || cleanCat.includes("pflege")) {
      category = language === "de" ? "Pflege & Soziales" : "Care & Social Sector";
    } else if (cleanCat.includes("rumah sakit")) {
      category = language === "de" ? "Kliniken & Krankenhäuser" : "Clinics & Hospitals";
    } else if (cleanCat.includes("hotellerie") || cleanCat.includes("gastronomie") || cleanCat.includes("hotel")) {
      category = language === "de" ? "Hotellerie & Gastronomie" : "Hospitality & Gastronomy";
    }

    if (cleanName.includes("unimed")) {
      name = language === "de" ? "UNIMED Deutsche Abteilung" : "UNIMED German Department";
    } else if (cleanName.includes("perusahaan jerman")) {
      name = language === "de" ? "Ausbildungsbetriebe" : "German Training Companies";
    } else if (cleanName.includes("gastronomi")) {
      name = language === "de" ? "Gastronomie & Pflege" : "Gastronomy & Healthcare";
    }

    return { name, category };
  };

  // Placed strictly after all hooks to uphold React Rules of Hooks
  if (activeItems.length === 0) {
    return null;
  }

  return (
    <div className="relative border-y border-[#173d3a]/15 bg-[#e7f0e9]/95 overflow-hidden py-4 sm:py-5">
      <style>{`
        @keyframes infinite-slider-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .infinite-slider-track {
          display: flex;
          width: max-content;
          animation: infinite-slider-scroll ${speedSeconds}s linear infinite;
        }
        ${pauseOnHover ? `
        .infinite-slider-container:hover .infinite-slider-track {
          animation-play-state: paused;
        }
        ` : ""}
        @media (prefers-reduced-motion: reduce) {
          .infinite-slider-track {
            animation-duration: 90s;
          }
        }
      `}</style>

      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 mb-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-[#1e6a3d]" />
          <p className="font-mono-ui text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.18em] text-[#4d6d64]">
            {label}
          </p>
        </div>
        {sectionTitle && (
          <p className="hidden md:block font-['Fraunces'] text-xs font-medium text-[#486b62] italic">
            {sectionTitle}
          </p>
        )}
      </div>

      <div className="relative w-full overflow-hidden infinite-slider-container">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-28 bg-gradient-to-r from-[#e7f0e9] via-[#e7f0e9]/85 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-28 bg-gradient-to-l from-[#e7f0e9] via-[#e7f0e9]/85 to-transparent" />

        <div className="infinite-slider-track flex items-center gap-3 sm:gap-4 pl-4">
          {duplicatedItems.map((item, index) => {
            const localized = getLocalizedItem(item);
            const safeLink = item.linkUrl ? getSafeHref(item.linkUrl, "") : "";
            const hasSafeLink = Boolean(safeLink && safeLink !== "#");
            const safeImg = getSafeMediaUrl(item.imageUrl);
            const CardWrapper = hasSafeLink ? "a" : "div";
            const linkProps = hasSafeLink
              ? {
                  href: safeLink,
                  target: safeLink.startsWith("http") ? "_blank" : undefined,
                  rel: safeLink.startsWith("http") ? "noopener noreferrer" : undefined,
                }
              : {};

            return (
              <CardWrapper
                key={`${item.id}-${index}`}
                {...linkProps}
                className="group/card flex items-center gap-3 rounded-xl sm:rounded-2xl border border-[#173d3a]/10 bg-white/80 backdrop-blur-xs px-3.5 sm:px-4 py-2 sm:py-2.5 shadow-[0_1px_4px_rgba(23,61,58,0.03)] hover:bg-white hover:border-[#173d3a]/25 hover:shadow-md transition-all duration-200 shrink-0 select-none"
                title={localized.name}
              >
                {safeImg ? (
                  <div className="flex h-9 w-auto min-w-[70px] max-w-[120px] sm:max-w-[150px] items-center justify-center overflow-hidden">
                    <img
                      src={safeImg}
                      alt={localized.name}
                      className="max-h-8 sm:max-h-9 w-auto max-w-full object-contain transition-transform duration-200 group-hover/card:scale-105"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#e7f0e9] text-[#173d3a]">
                    <Building2 size={16} />
                  </div>
                )}

                {showNames && (
                  <div className="flex flex-col pr-1">
                    <div className="flex items-center gap-1.5">
                      <span className="font-['Fraunces'] text-xs sm:text-[13px] font-semibold tracking-tight text-[#173d3a] transition-colors group-hover/card:text-[#d35f46] whitespace-nowrap">
                        {localized.name}
                      </span>
                      {hasSafeLink && (
                        <ExternalLink
                          size={10}
                          className="text-[#6b867e] opacity-0 group-hover/card:opacity-100 transition-opacity"
                        />
                      )}
                    </div>
                    {localized.category && (
                      <span className="font-mono-ui text-[8.5px] uppercase tracking-wider text-[#52756b] font-semibold">
                        {localized.category}
                      </span>
                    )}
                  </div>
                )}
              </CardWrapper>
            );
          })}
        </div>
      </div>
    </div>
  );
}
