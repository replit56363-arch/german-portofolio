import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";
import {
  ChevronDown,
  ArrowUpRight,
  Menu,
  X,
  Languages,
  Check,
  Building2,
} from "lucide-react";
import { useCmsSection } from "@/lib/use-cms";
import { useLanguage } from "@/lib/language-context";
import { getSafeHref, isExternalHref } from "@/lib/safe-url";

export type NavChild = {
  id: number | string;
  label: string;
  sublabel?: string;
  href: string;
  isExternal?: boolean;
  isVisible?: boolean;
};

export type NavItem = {
  id: number | string;
  label: string;
  sublabel?: string;
  href: string;
  order?: number;
  group?: "participants" | "companies" | string;
  isExternal?: boolean;
  isHighlighted?: boolean;
  isVisible?: boolean;
  children?: NavChild[];
};

const defaultNavbarData = {
  brandName: "ICH LIEBE DEUTSCH MEDAN",
  brandSubtitle: "Deutschkursinstitut in Medan",
  brandBadge: "ILD",
  ctaText: "Für Unternehmen",
  ctaHref: "/fuer-unternehmen",
  ctaEnabled: true,
  links: [
    {
      id: 1,
      label: "Beranda",
      href: "/",
      order: 1,
      group: "participants",
      isVisible: true,
    },
    {
      id: 2,
      label: "Program Kursus",
      sublabel: "5 Jalur Ke Jerman",
      href: "/layanan",
      order: 2,
      group: "participants",
      isVisible: true,
      children: [
        { id: 21, label: "1. Ausbildung", sublabel: "Sekolah Kejuruan & Praktik Bergaji", href: "/layanan", isVisible: true },
        { id: 22, label: "2. Au Pair", sublabel: "Tinggal Bersama Host Family & Kursus", href: "/layanan", isVisible: true },
        { id: 23, label: "3. FSJ / BFD", sublabel: "Program Sukarelawan Sosial 1 Tahun", href: "/layanan", isVisible: true },
        { id: 24, label: "4. G to G", sublabel: "Persiapan Bahasa Jalur Pemerintah", href: "/layanan", isVisible: true },
        { id: 25, label: "5. Kuliah / Studium", sublabel: "Persiapan Bahasa Universitas Jerman", href: "/layanan", isVisible: true },
      ],
    },
    {
      id: 3,
      label: "Kandidat Kami",
      sublabel: "Profil Kandidat B1–B2 (Publik)",
      href: "/kandidaten",
      order: 3,
      group: "companies",
      isVisible: true,
    },
    {
      id: 4,
      label: "Foto Alumni",
      sublabel: "Galeri Alumni di Jerman",
      href: "/alumni",
      order: 4,
      group: "participants",
      isVisible: true,
    },
    {
      id: 5,
      label: "Ruangan Kelas",
      sublabel: "Fasilitas Belajar",
      href: "/ruangan-kelas",
      order: 5,
      group: "participants",
      isVisible: true,
    },
    {
      id: 6,
      label: "Tentang Kami",
      sublabel: "Profil Lembaga & Pendiri",
      href: "/jakarta",
      order: 6,
      group: "participants",
      isVisible: true,
      children: [
        { id: 61, label: "Profil Lembaga", sublabel: "Ich Liebe Deutsch Medan Polonia", href: "/jakarta", isVisible: true },
        { id: 62, label: "Profil Pendiri", sublabel: "Lulusan UNIMED & 6 Tahun di Jerman", href: "/ueber-die-gruenderin", isVisible: true },
        { id: 63, label: "Kabar & Referensi", sublabel: "Artikel & Kisah Alumni", href: "/berita", isVisible: true },
      ],
    },
    {
      id: 7,
      label: "Untuk Perusahaan",
      sublabel: "Kooperation & Azubi-Suche",
      href: "/fuer-unternehmen",
      order: 7,
      group: "companies",
      isHighlighted: true,
      isVisible: true,
    },
  ] as NavItem[],
};

function BrandLogo({ name, subtitle }: { name?: string; subtitle?: string }) {
  return (
    <div className="flex items-center gap-3 text-[#173d3a] group">
      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border-2 border-[#173d3a] bg-[#f5eee3] shadow-sm transition-transform group-hover:scale-105 flex items-center justify-center p-0.5">
        <img
          src="/logo.png"
          alt={name || "ICH LIEBE DEUTSCH MEDAN Logo"}
          className="h-full w-full object-contain rounded-lg"
        />
      </div>
      <div>
        <div className="font-['Fraunces'] text-[18px] sm:text-[20px] font-semibold leading-none tracking-[-0.04em] text-[#173d3a]">
          {name || "ICH LIEBE DEUTSCH MEDAN"}
        </div>
        <div className="mt-1 font-mono-ui text-[8px] font-bold uppercase tracking-[0.16em] text-[#77918b]">
          {subtitle || "Medan · Deutschland"}
        </div>
      </div>
    </div>
  );
}

interface PublicNavbarProps {
  activeRoute?: string;
}

const navTranslationKeys: Record<string | number, { labelKey: string; subKey?: string }> = {
  1: { labelKey: "nav.home" },
  2: { labelKey: "nav.programs", subKey: "nav.programs_sub" },
  21: { labelKey: "nav.ausbildung", subKey: "nav.ausbildung_sub" },
  22: { labelKey: "nav.aupair", subKey: "nav.aupair_sub" },
  23: { labelKey: "nav.fsj", subKey: "nav.fsj_sub" },
  24: { labelKey: "nav.gtog", subKey: "nav.gtog_sub" },
  25: { labelKey: "nav.studium", subKey: "nav.studium_sub" },
  3: { labelKey: "nav.candidates", subKey: "nav.candidates_sub" },
  4: { labelKey: "nav.alumni", subKey: "nav.alumni_sub" },
  5: { labelKey: "nav.classrooms", subKey: "nav.classrooms_sub" },
  6: { labelKey: "nav.about", subKey: "nav.about_sub" },
  61: { labelKey: "nav.about_profile", subKey: "nav.about_profile_sub" },
  62: { labelKey: "nav.founder", subKey: "nav.founder_sub" },
  63: { labelKey: "nav.news_ref", subKey: "nav.news_ref_sub" },
  7: { labelKey: "nav.b2b", subKey: "nav.b2b_sub" },
  31: { labelKey: "nav.about_profile", subKey: "nav.about_profile_sub" },
  32: { labelKey: "nav.about_contact", subKey: "nav.about_contact_sub" },
  33: { labelKey: "nav.about_partner", subKey: "nav.about_partner_sub" },
  41: { labelKey: "nav.news", subKey: "nav.news_sub" },
  42: { labelKey: "nav.references", subKey: "nav.references_sub" },
  51: { labelKey: "nav.candidates", subKey: "nav.candidates_sub" },
  52: { labelKey: "nav.alumni_photos", subKey: "nav.alumni_photos_sub" },
  53: { labelKey: "nav.classrooms", subKey: "nav.classrooms_sub" },
};

export function PublicNavbar({ activeRoute }: PublicNavbarProps) {
  const [currentLocation] = useLocation();
  const activePath = activeRoute || currentLocation;
  const { data: cmsData } = useCmsSection("navbar");
  const { language, setLanguage, t, currentOption, availableLanguages } = useLanguage();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement | null>(null);

  const [expandedMobileMenus, setExpandedMobileMenus] = useState<Record<string, boolean>>({
    2: true,
  });
  const [activeHoverMenu, setActiveHoverMenu] = useState<string | number | null>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target as Node)) {
        setLangDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const navConfig = cmsData || defaultNavbarData;
  const rawLinks: NavItem[] = (navConfig.links || defaultNavbarData.links)
    .filter((l: NavItem) => l.isVisible !== false)
    .sort((a: NavItem, b: NavItem) => (Number(a.order) || 0) - (Number(b.order) || 0));

  // Separate regular links from highlighted B2B button (if any) so CTA slot remains crisp
  const navLinks = rawLinks.filter((l) => !l.isHighlighted);
  const highlightedLink = rawLinks.find((l) => l.isHighlighted);

  const participantLinks = navLinks.filter((l) => l.group !== "companies" && l.href !== "/kandidaten" && l.href !== "/fuer-unternehmen");
  const companyLinks = navLinks.filter((l) => l.group === "companies" || l.href === "/kandidaten" || l.href === "/fuer-unternehmen");

  const getNavText = (
    id: string | number,
    defaultLabel: string,
    defaultSublabel?: string,
    href?: string
  ) => {
    if (language === "id") {
      // Ensure cleaned Indonesian sublabels even if older CMS record had legacy wording
      const cleanHref = (href || "").trim().toLowerCase();
      if (cleanHref === "/kandidaten") {
        return { label: t("nav.candidates", defaultLabel), sublabel: defaultSublabel };
      }
      if (cleanHref === "/ueber-die-gruenderin" || cleanHref === "/pendiri") {
        return { label: t("nav.founder", defaultLabel), sublabel: defaultSublabel };
      }
      if (cleanHref === "/fuer-unternehmen" || cleanHref === "/ag-anfrage") {
        return { label: t("nav.b2b", defaultLabel), sublabel: defaultSublabel };
      }
      return { label: defaultLabel, sublabel: defaultSublabel };
    }

    const cleanLabel = (defaultLabel || "").trim().toLowerCase();
    const cleanHref = (href || "").trim().toLowerCase();

    let label = "";
    let sublabel = "";

    if (cleanHref === "/" && (cleanLabel.includes("beranda") || cleanLabel.includes("home"))) {
      label = t("nav.home");
    } else if (cleanHref === "/layanan" && (cleanLabel.includes("program") || cleanLabel.includes("kursus"))) {
      label = t("nav.programs");
      sublabel = t("nav.programs_sub");
    } else if (cleanHref === "/kandidaten" || cleanHref === "/siswa" || cleanHref === "/data-siswa") {
      label = t("nav.candidates");
      sublabel = t("nav.candidates_sub");
    } else if (cleanHref === "/fuer-unternehmen" || cleanHref === "/unternehmen" || cleanHref === "/ag-anfrage") {
      label = t("nav.b2b");
      sublabel = t("nav.b2b_sub");
    } else if (cleanHref === "/ueber-die-gruenderin" || cleanHref === "/pendiri") {
      label = t("nav.founder");
      sublabel = t("nav.founder_sub");
    } else if (cleanHref === "/alumni" || cleanHref === "/foto-alumni") {
      label = t("nav.alumni");
      sublabel = t("nav.alumni_sub");
    } else if (cleanHref === "/ruangan-kelas" || cleanHref === "/kelas") {
      label = t("nav.classrooms");
      sublabel = t("nav.classrooms_sub");
    } else if (
      (cleanHref === "/jakarta" || cleanHref === "/medan") &&
      (cleanLabel.includes("tentang") || cleanLabel.includes("about"))
    ) {
      label = t("nav.about");
      sublabel = t("nav.about_sub");
    } else if (cleanHref === "/jakarta" || cleanHref === "/medan") {
      label = t("nav.about_profile");
      sublabel = t("nav.about_profile_sub");
    } else if (cleanHref === "/berita") {
      label = t("nav.news_ref");
      sublabel = t("nav.news_ref_sub");
    } else if (cleanHref === "/referensi") {
      label = t("nav.references");
      sublabel = t("nav.references_sub");
    } else if (cleanHref === "/penempatan-berhasil") {
      label = t("nav.placements");
      sublabel = t("nav.placements_sub");
    }

    if (!label) {
      if (cleanLabel.includes("ausbildung")) {
        label = t("nav.ausbildung");
        sublabel = t("nav.ausbildung_sub");
      } else if (cleanLabel.includes("au pair")) {
        label = t("nav.aupair");
        sublabel = t("nav.aupair_sub");
      } else if (cleanLabel.includes("fsj") || cleanLabel.includes("bfd")) {
        label = t("nav.fsj");
        sublabel = t("nav.fsj_sub");
      } else if (cleanLabel.includes("g to g")) {
        label = t("nav.gtog");
        sublabel = t("nav.gtog_sub");
      } else if (cleanLabel.includes("kuliah") || cleanLabel.includes("studium")) {
        label = t("nav.studium");
        sublabel = t("nav.studium_sub");
      } else if (cleanLabel.includes("pendiri") || cleanLabel.includes("gründerin") || cleanLabel.includes("founder")) {
        label = t("nav.founder");
        sublabel = t("nav.founder_sub");
      } else if (cleanLabel.includes("profil lembaga")) {
        label = t("nav.about_profile");
        sublabel = t("nav.about_profile_sub");
      } else if (cleanLabel.includes("alamat") || cleanLabel.includes("kontak")) {
        label = t("nav.about_contact");
        sublabel = t("nav.about_contact_sub");
      } else if (cleanLabel.includes("perusahaan") || cleanLabel.includes("partner") || cleanLabel.includes("unternehmen")) {
        label = t("nav.b2b");
        sublabel = t("nav.b2b_sub");
      } else if (cleanLabel.includes("kandidat")) {
        label = t("nav.candidates");
        sublabel = t("nav.candidates_sub");
      } else if (cleanLabel.includes("kabar & berita") || cleanLabel.includes("berita") || cleanLabel.includes("artikel")) {
        label = t("nav.news");
        sublabel = t("nav.news_sub");
      } else if (cleanLabel.includes("referensi")) {
        label = t("nav.references");
        sublabel = t("nav.references_sub");
      } else if (cleanLabel.includes("ruangan") || cleanLabel.includes("kelas") || cleanLabel.includes("fasilitas")) {
        label = t("nav.classrooms");
        sublabel = t("nav.classrooms_sub");
      } else if (cleanLabel.includes("alumni")) {
        label = t("nav.alumni");
        sublabel = t("nav.alumni_sub");
      } else if (cleanLabel.includes("siswa")) {
        label = t("nav.candidates");
        sublabel = t("nav.candidates_sub");
      } else if (cleanLabel.includes("tentang")) {
        label = t("nav.about");
        sublabel = t("nav.about_sub");
      } else if (cleanLabel.includes("beranda")) {
        label = t("nav.home");
      } else if (cleanLabel.includes("program")) {
        label = t("nav.programs");
        sublabel = t("nav.programs_sub");
      }
    }

    if (!label) {
      const itemKey = navTranslationKeys[id];
      if (itemKey) {
        label = t(itemKey.labelKey, defaultLabel);
        if (itemKey.subKey) {
          sublabel = t(itemKey.subKey, defaultSublabel);
        }
      }
    }

    return {
      label: label || defaultLabel,
      sublabel: sublabel || defaultSublabel,
    };
  };

  const brandSubtitle = t("nav.brand_subtitle", navConfig.brandSubtitle);
  const rawCtaHref = highlightedLink?.href || navConfig.ctaHref || "/fuer-unternehmen";
  const ctaHref = getSafeHref(rawCtaHref, "/fuer-unternehmen");
  const ctaText =
    language !== "id"
      ? t("nav.cta", highlightedLink?.label || navConfig.ctaText)
      : highlightedLink?.label || navConfig.ctaText || "Untuk Perusahaan";

  const handleMouseEnter = (itemId: string | number) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setActiveHoverMenu(itemId);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveHoverMenu(null);
    }, 180);
  };

  const toggleMobileSubmenu = (id: string | number) => {
    setExpandedMobileMenus((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const isItemActive = (item: NavItem) => {
    if (item.href === activePath) return true;
    if (item.children?.some((c) => c.href === activePath)) return true;
    if (item.href !== "/" && activePath.startsWith(item.href)) return true;
    if (item.href === "/kandidaten" && (activePath.startsWith("/siswa") || activePath.startsWith("/data-siswa"))) return true;
    return false;
  };

  const renderDesktopNavItem = (item: NavItem) => {
    const hasChildren = Array.isArray(item.children) && item.children.length > 0;
    const active = isItemActive(item);
    const isOpen = activeHoverMenu === item.id;
    const itemText = getNavText(item.id, item.label, item.sublabel, item.href);
    const safeHref = getSafeHref(item.href, "/");

    if (!hasChildren) {
      return (
        <Link
          key={item.id}
          href={safeHref}
          className={`relative py-2 font-mono-ui text-[11px] font-bold uppercase tracking-[0.12em] whitespace-nowrap transition-colors ${
            active ? "text-[#d35f46]" : "text-[#486961] hover:text-[#d35f46]"
          }`}
        >
          {itemText.label}
          {active && (
            <span className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-[#d35f46]" />
          )}
        </Link>
      );
    }

    return (
      <div
        key={item.id}
        className="relative py-2"
        onMouseEnter={() => handleMouseEnter(item.id)}
        onMouseLeave={handleMouseLeave}
      >
        <button
          type="button"
          onClick={() => setActiveHoverMenu(isOpen ? null : item.id)}
          aria-expanded={isOpen}
          className={`group inline-flex items-center gap-1 font-mono-ui text-[11px] font-bold uppercase tracking-[0.12em] whitespace-nowrap transition-colors focus:outline-none ${
            active || isOpen ? "text-[#d35f46]" : "text-[#486961] hover:text-[#d35f46]"
          }`}
        >
          <span>{itemText.label}</span>
          <ChevronDown
            size={13}
            className={`transition-transform duration-200 ${
              isOpen ? "rotate-180 text-[#d35f46]" : "text-[#77918b] group-hover:text-[#d35f46]"
            }`}
          />
          {active && (
            <span className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-[#d35f46]" />
          )}
        </button>

        {isOpen && (
          <div
            className="absolute left-0 top-full pt-2 z-50 min-w-[270px] animate-in fade-in zoom-in-95 duration-150"
            onMouseEnter={() => handleMouseEnter(item.id)}
            onMouseLeave={handleMouseLeave}
          >
            <div className="overflow-hidden rounded-2xl border border-[#173d3a]/15 bg-white p-2 shadow-[0_18px_38px_rgba(23,61,58,0.14)] ring-1 ring-black/5">
              <div className="mb-1.5 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#8ea49e] border-b border-[#f0f4f2]">
                {itemText.sublabel || itemText.label}
              </div>
              <div className="space-y-0.5">
                {item.children
                  ?.filter((c) => c.isVisible !== false)
                  .map((child) => {
                    const childHref = getSafeHref(child.href, "/");
                    const isChildActive = activePath === childHref;
                    const childText = getNavText(child.id, child.label, child.sublabel, childHref);
                    return (
                      <Link
                        key={child.id}
                        href={childHref}
                        onClick={() => setActiveHoverMenu(null)}
                        className={`group/item flex items-center justify-between rounded-xl px-3 py-2.5 transition-all text-left ${
                          isChildActive
                            ? "bg-[#f5eee3] text-[#d35f46]"
                            : "text-[#173d3a] hover:bg-[#fbf7f0] hover:text-[#d35f46]"
                        }`}
                      >
                        <div>
                          <div className="font-mono-ui text-[11px] font-bold uppercase tracking-[0.08em] flex items-center gap-1.5">
                            {childText.label}
                            {isChildActive && <span className="h-1.5 w-1.5 rounded-full bg-[#d35f46]" />}
                          </div>
                          {childText.sublabel && (
                            <div className="mt-0.5 text-[10px] text-[#718b84] group-hover/item:text-[#526d66] line-clamp-1">
                              {childText.sublabel}
                            </div>
                          )}
                        </div>
                        <ArrowUpRight
                          size={14}
                          className={`shrink-0 transition-transform ${
                            isChildActive
                              ? "text-[#d35f46] opacity-100"
                              : "text-[#d35f46] opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-0.5"
                          }`}
                        />
                      </Link>
                    );
                  })}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <header className="relative z-40 border-b border-[#173d3a]/15 bg-[#f5eee3]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-3.5 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" aria-label="Kembali ke halaman utama">
          <BrandLogo name={navConfig.brandName} subtitle={brandSubtitle} />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-4 xl:gap-5 lg:flex" aria-label="Navigasi Utama">
          {/* Group 1: Für Teilnehmende / Untuk Peserta */}
          <div className="flex items-center gap-4 xl:gap-5">
            {participantLinks.map(renderDesktopNavItem)}
          </div>

          {/* Group Divider */}
          {companyLinks.length > 0 && <span className="h-4 w-px bg-[#173d3a]/20" aria-hidden="true" />}

          {/* Group 2: Für Unternehmen / Untuk Perusahaan */}
          {companyLinks.length > 0 && (
            <div className="flex items-center gap-4">
              {companyLinks.map(renderDesktopNavItem)}
            </div>
          )}

          {/* Language Selector Dropdown */}
          <div className="relative" ref={langDropdownRef}>
            <button
              type="button"
              onClick={() => setLangDropdownOpen((v) => !v)}
              aria-expanded={langDropdownOpen}
              aria-label="Pilih Bahasa / Language / Sprache"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#173d3a]/20 bg-white/80 px-2.5 py-1.5 font-mono-ui text-[11px] font-bold text-[#173d3a] shadow-xs transition-all hover:border-[#d35f46] hover:bg-[#fffdf9] focus:outline-none"
            >
              <span className="text-sm leading-none">{currentOption.flag}</span>
              <span className="tracking-[0.08em]">{currentOption.short}</span>
              <ChevronDown
                size={12}
                className={`text-[#77918b] transition-transform duration-200 ${
                  langDropdownOpen ? "rotate-180 text-[#d35f46]" : ""
                }`}
              />
            </button>

            {langDropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-52 rounded-2xl border border-[#173d3a]/15 bg-white p-1.5 shadow-[0_14px_34px_rgba(23,61,58,0.12)] ring-1 ring-black/5 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="flex items-center gap-1.5 border-b border-[#f0f4f2] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-[#8ea49e]">
                  <Languages size={12} className="text-[#d35f46]" />
                  <span>Sprache / Bahasa / Language</span>
                </div>
                <div className="mt-1 space-y-0.5">
                  {availableLanguages.map((opt) => {
                    const isSelected = opt.code === language;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => {
                          setLanguage(opt.code);
                          setLangDropdownOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left font-mono-ui text-[11px] font-bold tracking-[0.04em] transition-colors ${
                          isSelected
                            ? "bg-[#f5eee3] text-[#d35f46]"
                            : "text-[#173d3a] hover:bg-[#fbf7f0] hover:text-[#d35f46]"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-base">{opt.flag}</span>
                          <span>{opt.label}</span>
                        </span>
                        {isSelected && <Check size={14} className="text-[#d35f46]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Highlighted B2B / CTA Button */}
          {navConfig.ctaEnabled !== false && (
            isExternalHref(ctaHref) ? (
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-[#d35f46] px-4 py-2.5 font-mono-ui text-[10px] font-bold uppercase tracking-[0.12em] text-[#fff8ee] shadow-[3px_3px_0_#173d3a] transition-all hover:-translate-y-0.5 whitespace-nowrap"
              >
                <Building2 size={13} />
                <span>{ctaText}</span>
                <ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ) : (
              <Link
                href={ctaHref}
                className="group inline-flex items-center gap-2 rounded-full bg-[#d35f46] px-4 py-2.5 font-mono-ui text-[10px] font-bold uppercase tracking-[0.12em] text-[#fff8ee] shadow-[3px_3px_0_#173d3a] transition-all hover:-translate-y-0.5 whitespace-nowrap"
              >
                <Building2 size={13} />
                <span>{ctaText}</span>
                <ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            )
          )}
        </nav>

        {/* Mobile / Tablet Header Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => {
              const nextLang = language === "id" ? "de" : language === "de" ? "en" : "id";
              setLanguage(nextLang);
            }}
            aria-label="Ganti Bahasa (Indonesia / Jerman / Inggris)"
            className="flex items-center gap-1.5 rounded-full border border-[#173d3a]/20 bg-white/80 px-2.5 py-1.5 font-mono-ui text-[10px] font-bold text-[#173d3a] shadow-xs active:scale-95 transition-transform"
          >
            <span className="text-sm leading-none">{currentOption.flag}</span>
            <span>{currentOption.short}</span>
            <Languages size={12} className="text-[#77918b]" />
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded-full border border-[#173d3a]/20 p-2 text-[#173d3a] hover:bg-[#e8f0e9]"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <nav
          className="mx-4 mb-4 flex flex-col gap-1.5 rounded-2xl border border-[#173d3a]/15 bg-[#fffaf2] p-3 shadow-lg lg:hidden animate-in fade-in slide-in-from-top-2 duration-150"
          aria-label="Menu mobile"
        >
          {/* Mobile Language Switcher */}
          <div className="mb-2 rounded-xl bg-[#f5eee3] p-2.5 border border-[#173d3a]/10">
            <div className="mb-1.5 flex items-center justify-between px-1 text-[9px] font-mono-ui font-bold uppercase tracking-[0.14em] text-[#638079]">
              <span className="flex items-center gap-1.5">
                <Languages size={12} className="text-[#d35f46]" />
                {language === "de" ? "Sprache wählen" : language === "en" ? "Select Language" : "Pilihan Bahasa"}
              </span>
              <span className="text-[9px] font-extrabold text-[#d35f46]">{currentOption.label}</span>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {availableLanguages.map((opt) => {
                const isSelected = opt.code === language;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLanguage(opt.code)}
                    className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-center font-mono-ui text-[11px] font-bold tracking-[0.06em] transition-all ${
                      isSelected
                        ? "bg-[#173d3a] text-[#fff8ee] shadow-xs"
                        : "bg-white/80 text-[#173d3a] hover:bg-white"
                    }`}
                  >
                    <span>{opt.flag}</span>
                    <span>{opt.short}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="px-2 pt-1 font-mono-ui text-[9px] font-bold uppercase tracking-[0.18em] text-[#78938d]">
            {t("nav.group_participants")}
          </div>

          {participantLinks.map((item) => {
            const hasChildren = Array.isArray(item.children) && item.children.length > 0;
            const isExpanded = !!expandedMobileMenus[item.id];
            const active = isItemActive(item);
            const itemText = getNavText(item.id, item.label, item.sublabel, item.href);
            const safeHref = getSafeHref(item.href, "/");

            if (!hasChildren) {
              return (
                <Link
                  key={item.id}
                  href={safeHref}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-xl px-4 py-2.5 font-mono-ui text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
                    active ? "bg-[#f5eee3] text-[#d35f46]" : "text-[#34524c] hover:bg-[#f1ede3]"
                  }`}
                >
                  {itemText.label}
                </Link>
              );
            }

            return (
              <div key={item.id} className="rounded-xl bg-[#fbf7f0] p-1 border border-[#173d3a]/10">
                <button
                  type="button"
                  onClick={() => toggleMobileSubmenu(item.id)}
                  className="flex w-full items-center justify-between px-3 py-2 text-left font-mono-ui text-[11px] font-bold uppercase tracking-[0.12em] text-[#173d3a]"
                >
                  <span className={active ? "text-[#d35f46]" : ""}>{itemText.label}</span>
                  <ChevronDown
                    size={16}
                    className={`text-[#77918b] transition-transform ${isExpanded ? "rotate-180 text-[#d35f46]" : ""}`}
                  />
                </button>

                {isExpanded && (
                  <div className="mt-1 space-y-1 border-t border-[#173d3a]/10 pt-1.5 pl-2">
                    {item.children
                      ?.filter((c) => c.isVisible !== false)
                      .map((child) => {
                        const childHref = getSafeHref(child.href, "/");
                        const isChildActive = activePath === childHref;
                        const childText = getNavText(child.id, child.label, child.sublabel, childHref);
                        return (
                          <Link
                            key={child.id}
                            href={childHref}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs transition-colors ${
                              isChildActive
                                ? "bg-[#f5eee3] font-bold text-[#d35f46]"
                                : "text-[#4d6a63] hover:bg-white hover:text-[#173d3a]"
                            }`}
                          >
                            <div>
                              <div className="font-mono-ui text-[10px] font-bold uppercase tracking-[0.08em]">
                                {childText.label}
                              </div>
                              {childText.sublabel && (
                                <div className="text-[9px] text-[#718b84]">{childText.sublabel}</div>
                              )}
                            </div>
                            <ArrowUpRight size={13} className="text-[#d35f46]" />
                          </Link>
                        );
                      })}
                  </div>
                )}
              </div>
            );
          })}

          <div className="mt-2 border-t border-[#173d3a]/10 px-2 pt-2 font-mono-ui text-[9px] font-bold uppercase tracking-[0.18em] text-[#78938d]">
            {t("nav.group_companies")}
          </div>

          {companyLinks.map((item) => {
            const safeHref = getSafeHref(item.href, "/kandidaten");
            const active = isItemActive(item);
            const itemText = getNavText(item.id, item.label, item.sublabel, safeHref);
            return (
              <Link
                key={item.id}
                href={safeHref}
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-xl px-4 py-2.5 font-mono-ui text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
                  active ? "bg-[#f5eee3] text-[#d35f46]" : "text-[#34524c] hover:bg-[#f1ede3]"
                }`}
              >
                {itemText.label}
              </Link>
            );
          })}

          {/* CTA Mobile */}
          {navConfig.ctaEnabled !== false && (
            isExternalHref(ctaHref) ? (
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#d35f46] px-4 py-3 font-mono-ui text-[11px] font-bold uppercase tracking-[0.14em] text-[#fff8ee]"
              >
                <Building2 size={14} />
                <span>{ctaText}</span>
                <ArrowUpRight size={15} />
              </a>
            ) : (
              <Link
                href={ctaHref}
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#d35f46] px-4 py-3 font-mono-ui text-[11px] font-bold uppercase tracking-[0.14em] text-[#fff8ee]"
              >
                <Building2 size={14} />
                <span>{ctaText}</span>
                <ArrowUpRight size={15} />
              </Link>
            )
          )}
        </nav>
      )}
    </header>
  );
}
