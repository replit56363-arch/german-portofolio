import { Link } from "wouter";
import { useCmsSection } from "@/lib/use-cms";
import { useLanguage } from "@/lib/language-context";
import { getSafeHref, isExternalHref } from "@/lib/safe-url";
import { Globe2, Mail, Phone, MapPin, ArrowUpRight, MessageCircle } from "lucide-react";

function FooterLogo({ name, subtitle }: { name?: string; subtitle?: string }) {
  return (
    <div className="flex items-center gap-3 text-[#173d3a]">
      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border-2 border-[#173d3a] bg-[#f5eee3] shadow-sm flex items-center justify-center p-0.5">
        <img
          src="/logo.png"
          alt={name || "ICH LIEBE DEUTSCH MEDAN Logo"}
          className="h-full w-full object-contain rounded-lg"
        />
      </div>
      <div>
        <div className="font-['Fraunces'] text-[20px] font-semibold leading-none tracking-[-0.04em] text-[#173d3a]">
          {name || "ICH LIEBE DEUTSCH MEDAN"}
        </div>
        <div className="mt-1 font-mono-ui text-[8px] font-bold uppercase tracking-[0.18em] text-[#77918b]">
          {subtitle || "Medan · Deutschland"}
        </div>
      </div>
    </div>
  );
}

const defaultFooterData = {
  brandName: "ICH LIEBE DEUTSCH MEDAN",
  brandSubtitle: "Lembaga Kursus Bahasa Jerman di Medan · Persiapan Kandidat Ausbildung",
  tagline: "“Deutsch lernen. Deutschland verstehen. Zukunft gestalten.” — Belajar bahasa Jerman, memahami kehidupan di Jerman, dan mempersiapkan masa depan dengan terstruktur.",
  copyright: "© 2024–2026 ICH LIEBE DEUTSCH MEDAN. Hak cipta dilindungi undang-undang.",
  contactEmail: "ichliebedtschmedan@gmail.com",
  contactPhone: "082127324453",
  addressJakarta: "Jl. Ternak II No. 39, Medan Polonia, Kota Medan, Sumatera Utara",
  addressGermany: "Koordinasi Mitra Ausbildungsbetriebe di Jerman · Medan – Deutschland",
  links: [
    { id: 1, label: "Beranda", href: "/", category: "Navigasi", order: 1 },
    { id: 2, label: "Program Kursus", href: "/layanan", category: "Navigasi", order: 2 },
    { id: 3, label: "Kandidat Kami", href: "/kandidaten", category: "Perusahaan", order: 3 },
    { id: 4, label: "Untuk Perusahaan", href: "/fuer-unternehmen", category: "Perusahaan", order: 4 },
    { id: 5, label: "Profil Pendiri", href: "/ueber-die-gruenderin", category: "Tentang", order: 5 },
    { id: 6, label: "Tentang Lembaga", href: "/jakarta", category: "Tentang", order: 6 },
    { id: 7, label: "Foto Alumni", href: "/alumni", category: "Informasi", order: 7 },
    { id: 8, label: "Ruangan Kelas", href: "/ruangan-kelas", category: "Informasi", order: 8 },
    { id: 9, label: "Kabar Terbaru", href: "/berita", category: "Informasi", order: 9 },
    { id: 10, label: "Impressum", href: "/impressum", category: "Legal", order: 10 },
    { id: 11, label: "Datenschutz", href: "/datenschutz", category: "Legal", order: 11 },
    { id: 12, label: "Portal Admin", href: "/login", category: "Legal", order: 12 },
  ],
  socialLinks: [
    { id: 1, platform: "WhatsApp", label: "082127324453", url: "https://wa.me/6282127324453" },
    { id: 2, platform: "Email", label: "ichliebedtschmedan@gmail.com", url: "mailto:ichliebedtschmedan@gmail.com" },
    { id: 3, platform: "Instagram", label: "@ichliebedeutschmedan", url: "https://instagram.com" },
  ],
};

export function PublicFooter() {
  const { data: cmsData } = useCmsSection("footer");
  const { language, t } = useLanguage();
  const footer = cmsData || defaultFooterData;

  const brandSubtitle = language !== "id" ? t("nav.brand_subtitle", footer.brandSubtitle) : footer.brandSubtitle;
  const tagline = language !== "id" ? t("footer.tagline", footer.tagline) : (footer.tagline || defaultFooterData.tagline);

  const rawLinks = Array.isArray(footer.links) && footer.links.length > 0 ? footer.links : defaultFooterData.links;

  // Group into 4 clean columns regardless of custom category names
  const columns = [
    {
      key: "nav",
      title: language === "de" ? "Programme & Lernen" : language === "en" ? "Programs & Campus" : "Program & Belajar",
      matcher: (c: string, href: string) =>
        c === "Navigasi" || c === "Layanan" || c === "Galeri" || c === "Fasilitas" || href === "/" || href === "/layanan" || href === "/alumni" || href === "/ruangan-kelas",
    },
    {
      key: "b2b",
      title: language === "de" ? "Für Unternehmen" : language === "en" ? "For Companies" : "Perusahaan (B2B)",
      matcher: (c: string, href: string) =>
        c === "Perusahaan" || href === "/kandidaten" || href === "/fuer-unternehmen" || href === "/ag-anfrage",
    },
    {
      key: "about",
      title: language === "de" ? "Institut & Aktuelles" : language === "en" ? "Institute & News" : "Profil & Kabar",
      matcher: (c: string, href: string) =>
        c === "Tentang" || c === "Informasi" || href === "/ueber-die-gruenderin" || href === "/jakarta" || href === "/berita" || href === "/referensi",
    },
    {
      key: "legal",
      title: language === "de" ? "Rechtliches & Kontakt" : language === "en" ? "Legal & Admin" : "Legal & Kontak",
      matcher: (c: string, href: string) =>
        c === "Legal" || c === "Kontak" || href === "/impressum" || href === "/datenschutz" || href === "/login" || href.startsWith("https://wa.me"),
    },
  ];

  const getFooterLinkLabel = (label: string, href: string) => {
    const cleanHref = (href || "").toLowerCase();
    if (cleanHref === "/kandidaten" || cleanHref === "/siswa") return t("nav.candidates", label);
    if (cleanHref === "/fuer-unternehmen" || cleanHref === "/ag-anfrage") return t("nav.b2b", label);
    if (cleanHref === "/ueber-die-gruenderin" || cleanHref === "/pendiri") return t("nav.founder", label);
    if (cleanHref === "/impressum") return t("nav.impressum", "Impressum");
    if (cleanHref === "/datenschutz") return t("nav.datenschutz", "Datenschutz");

    if (language === "id") return label;
    const cleanLabel = (label || "").toLowerCase();

    if (cleanHref === "/" || cleanLabel.includes("beranda")) return t("nav.home");
    if (cleanHref === "/layanan" || cleanLabel.includes("program")) return t("nav.programs");
    if (cleanHref === "/jakarta" || cleanHref === "/medan" || cleanLabel.includes("tentang")) return t("nav.about_profile");
    if (cleanHref === "/alumni" || cleanLabel.includes("alumni")) return t("nav.alumni");
    if (cleanHref === "/ruangan-kelas" || cleanLabel.includes("kelas") || cleanLabel.includes("ruangan")) return t("nav.classrooms");
    if (cleanHref === "/berita" || cleanLabel.includes("kabar") || cleanLabel.includes("berita")) return t("nav.news");
    if (cleanHref === "/referensi" || cleanLabel.includes("referensi")) return t("nav.references");
    if (cleanLabel.includes("whatsapp")) return language === "de" ? "WhatsApp-Kontakt" : "WhatsApp Contact";
    if (cleanLabel.includes("portal") || cleanHref === "/login") return language === "de" ? "Admin-Portal" : "Admin Portal";

    return label;
  };

  const phoneClean = (footer.contactPhone || "082127324453").replace(/[^0-9+]/g, "");
  const waHref = phoneClean.startsWith("0")
    ? `https://wa.me/62${phoneClean.slice(1)}`
    : `https://wa.me/${phoneClean.replace(/^\+/, "")}`;

  return (
    <footer className="border-t border-[#173d3a]/15 bg-[#eef4f0] text-[#173d3a]">
      <div className="mx-auto max-w-[1240px] px-5 py-14 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_2.2fr]">
          {/* Brand Col */}
          <div>
            <Link href="/">
              <FooterLogo name={footer.brandName} subtitle={brandSubtitle} />
            </Link>
            <p className="mt-4 max-w-sm text-xs leading-6 text-[#5b7871]">
              {tagline}
            </p>

            <div className="mt-6 space-y-2.5 text-xs text-[#526f68]">
              {footer.addressJakarta && (
                <div className="flex items-start gap-2">
                  <MapPin size={14} className="mt-0.5 text-[#d35f46] shrink-0" />
                  <span>
                    <strong>{language === "de" ? "Standort Medan:" : language === "en" ? "Medan Campus:" : "Lokasi Medan:"}</strong>{" "}
                    {footer.addressJakarta}
                  </span>
                </div>
              )}
              {footer.addressGermany && (
                <div className="flex items-start gap-2">
                  <Globe2 size={14} className="mt-0.5 text-[#3a8b79] shrink-0" />
                  <span>
                    <strong>{language === "de" ? "Ausrichtung:" : language === "en" ? "Focus:" : "Koordinasi:"}</strong>{" "}
                    {footer.addressGermany}
                  </span>
                </div>
              )}
              {footer.contactEmail && (
                <div className="flex items-center gap-2">
                  <Mail size={14} className="text-[#d35f46] shrink-0" />
                  <a href={`mailto:${footer.contactEmail}`} className="hover:text-[#d35f46] transition-colors font-medium">
                    {footer.contactEmail}
                  </a>
                </div>
              )}
              {footer.contactPhone && (
                <div className="flex items-center gap-2">
                  <Phone size={14} className="text-[#3a8b79] shrink-0" />
                  <a href={`tel:${footer.contactPhone}`} className="hover:text-[#d35f46] transition-colors font-medium">
                    {footer.contactPhone}
                  </a>
                </div>
              )}
            </div>

            <div className="mt-5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#173d3a] px-3.5 py-2 font-mono-ui text-[10px] font-bold uppercase tracking-[0.1em] text-[#fff8ee] shadow-sm transition-all hover:bg-[#d35f46] hover:-translate-y-0.5"
              >
                <MessageCircle size={13} className="text-[#f4c76b]" />
                <span>WhatsApp: {footer.contactPhone || "082127324453"}</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid gap-6 grid-cols-2 sm:grid-cols-4">
            {columns.map((col) => {
              const colLinks = rawLinks.filter((l: any) => col.matcher(l.category || "Navigasi", l.href || ""));
              return (
                <div key={col.key}>
                  <p className="font-mono-ui text-[10px] font-bold uppercase tracking-[0.16em] text-[#78938d] border-b border-[#173d3a]/10 pb-2">
                    {col.title}
                  </p>
                  <ul className="mt-3.5 space-y-2.5">
                    {colLinks.map((link: any) => {
                      const safeHref = getSafeHref(link.href, "/");
                      const external = isExternalHref(safeHref);
                      const displayLabel = getFooterLinkLabel(link.label, safeHref);
                      return (
                        <li key={link.id || `${link.label}-${safeHref}`}>
                          {external ? (
                            <a
                              href={safeHref}
                              target={safeHref.startsWith("http") ? "_blank" : undefined}
                              rel={safeHref.startsWith("http") ? "noopener noreferrer" : undefined}
                              className="font-mono-ui text-[11px] font-bold uppercase tracking-[0.08em] text-[#3d5d56] transition-colors hover:text-[#d35f46] inline-flex items-center gap-1"
                            >
                              <span>{displayLabel}</span>
                              {safeHref.startsWith("http") && <ArrowUpRight size={11} className="text-[#89a39b]" />}
                            </a>
                          ) : (
                            <Link
                              href={safeHref}
                              className="font-mono-ui text-[11px] font-bold uppercase tracking-[0.08em] text-[#3d5d56] transition-colors hover:text-[#d35f46]"
                            >
                              {displayLabel}
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[#173d3a]/15 pt-6 text-xs text-[#718d86] sm:flex-row sm:items-center sm:justify-between">
          <div className="font-mono-ui text-[10px] tracking-[0.08em]">
            {language !== "id" ? t("footer.rights", footer.copyright) : (footer.copyright || defaultFooterData.copyright)}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/impressum" className="font-mono-ui text-[10px] font-bold uppercase tracking-[0.1em] text-[#55756e] transition-colors hover:text-[#d35f46]">
              Impressum
            </Link>
            <Link href="/datenschutz" className="font-mono-ui text-[10px] font-bold uppercase tracking-[0.1em] text-[#55756e] transition-colors hover:text-[#d35f46]">
              Datenschutz
            </Link>
            {(footer.socialLinks || defaultFooterData.socialLinks).map((soc: any) => (
              <a
                key={soc.id || soc.platform}
                href={getSafeHref(soc.url, "#")}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-ui text-[10px] font-bold uppercase tracking-[0.1em] text-[#55756e] transition-colors hover:text-[#d35f46]"
              >
                {soc.platform}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
