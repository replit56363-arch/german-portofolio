import { AlertTriangle, ArrowLeft, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { useCmsSection } from "@/lib/use-cms";
import { useLanguage } from "@/lib/language-context";
import { useSEO } from "@/lib/use-seo";
import { PublicNavbar } from "@/components/public-navbar";
import { PublicFooter } from "@/components/public-footer";

interface LegalPageProps {
  mode: "impressum" | "datenschutz";
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 font-mono-ui text-[10px] font-bold uppercase tracking-[0.2em] text-[#d35f46]">
      <span className="h-px w-8 bg-[#d35f46]" />
      {children}
    </div>
  );
}

export default function LegalPage({ mode }: LegalPageProps) {
  const { language, t } = useLanguage();
  const { data: legalCms } = useCmsSection("legal");

  const impressum = legalCms?.impressum || {};
  const datenschutz = legalCms?.datenschutz || {};

  const isImpressum = mode === "impressum";
  const pageTitle = isImpressum ? impressum.title || "Impressum" : datenschutz.title || "Datenschutzerklärung";
  const pageSubtitle = isImpressum
    ? impressum.subtitle || "Pflichtangaben und Kontaktinformationen von ICH LIEBE DEUTSCH MEDAN"
    : datenschutz.subtitle || "Informationen zur Verarbeitung personenbezogener Daten";

  useSEO({
    title: `${pageTitle} — ICH LIEBE DEUTSCH MEDAN`,
    description: pageSubtitle,
    canonicalPath: isImpressum ? "/impressum" : "/datenschutz",
    lang: language,
  });

  const hasPlaceholderNotice = useMemoHasPlaceholder(isImpressum ? impressum : datenschutz);

  return (
    <div className="min-h-[100dvh] flex flex-col overflow-hidden bg-[#f5eee3] text-[#173d3a]">
      <PublicNavbar activeRoute={isImpressum ? "/impressum" : "/datenschutz"} />

      <main className="mx-auto w-full max-w-[960px] flex-1 px-5 py-16 lg:px-8 lg:py-20">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 font-mono-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#77918b] hover:text-[#d35f46]"
        >
          <ArrowLeft size={14} /> {t("common.back_home", "Kembali ke beranda")}
        </Link>

        <SectionLabel>{isImpressum ? impressum.eyebrow || "Rechtliche Hinweise" : datenschutz.eyebrow || "Datenschutz"}</SectionLabel>
        <h1 className="mt-5 font-['Fraunces'] text-4xl font-medium leading-tight tracking-[-0.05em] sm:text-6xl">
          {pageTitle}
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-[#55736b]">{pageSubtitle}</p>

        {hasPlaceholderNotice && (
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-400 bg-amber-50 p-4 text-xs leading-6 text-amber-950">
            <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-700" />
            <span>
              {t(
                "legal.incomplete_banner",
                "Operator Notice: Fields marked «bitte ergänzen» must be completed in CMS > Legal (Impressum & Datenschutz) before final launch."
              )}
            </span>
          </div>
        )}

        {isImpressum ? (
          <div className="mt-10 space-y-6">
            <div className="rounded-[1.5rem] border border-[#173d3a]/15 bg-white p-7 sm:p-9">
              <dl className="grid gap-5 sm:grid-cols-2">
                <div>
                  <dt className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#829891]">
                    {t("legal.field_institute", "Institut / Anbieter")}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-[#173d3a]">
                    {impressum.instituteName || "ICH LIEBE DEUTSCH MEDAN"}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#829891]">
                    {t("legal.field_legal_form", "Rechtsform")}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-[#173d3a]">
                    {impressum.legalForm || "bitte ergänzen"}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#829891]">
                    {t("legal.field_owner", "Inhaberin / Vertretungsberechtigt")}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-[#173d3a]">
                    {impressum.ownerName || "bitte ergänzen"}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#829891]">
                    {t("legal.field_address", "Anschrift")}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-6 text-[#486961]">
                    {impressum.address || "Jl. Ternak II No. 39, Medan Polonia, Kota Medan, Sumatera Utara"}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#829891]">
                    {t("legal.field_contact", "Kontakt")}
                  </dt>
                  <dd className="mt-1.5 space-y-1 text-sm text-[#486961]">
                    <div>Tel / WhatsApp: {impressum.phone || "+62 821-2732-4453"}</div>
                    <div>E-Mail: {impressum.email || "ichliebedtschmedan@gmail.com"}</div>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#829891]">
                    {t("legal.field_license", "Registrierungs- / Lizenznummer")}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-[#173d3a]">
                    {impressum.licenseNumber || "bitte ergänzen"}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#829891]">
                    {t("legal.field_editorial", "Verantwortlich für den Inhalt")}
                  </dt>
                  <dd className="mt-1.5 text-sm text-[#486961]">
                    {impressum.responsiblePerson || "bitte ergänzen"}
                  </dd>
                </div>
              </dl>
            </div>

            {impressum.disclaimerNote && (
              <div className="flex items-start gap-3 rounded-[1.4rem] border border-[#173d3a]/15 bg-[#e7f0e9] p-6 text-sm leading-6 text-[#315c54]">
                <ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#d35f46]" />
                <p>{impressum.disclaimerNote}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-10 space-y-6">
            {datenschutz.lastUpdated && (
              <p className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#829891]">
                {datenschutz.lastUpdated}
              </p>
            )}

            <div className="rounded-[1.5rem] border border-[#173d3a]/15 bg-white p-7 sm:p-9 space-y-6">
              {(Array.isArray(datenschutz.sections) ? datenschutz.sections : []).map((sec: any) => (
                <section key={sec.id || sec.title} className="border-b border-[#173d3a]/10 pb-5 last:border-b-0 last:pb-0">
                  <h2 className="font-['Fraunces'] text-2xl font-semibold text-[#173d3a]">{sec.title}</h2>
                  <p className="mt-2.5 text-sm leading-7 text-[#486961]">{sec.body}</p>
                </section>
              ))}
            </div>
          </div>
        )}
      </main>

      <PublicFooter />
    </div>
  );
}

function useMemoHasPlaceholder(obj: Record<string, any>): boolean {
  try {
    return JSON.stringify(obj).toLowerCase().includes("bitte ergänzen");
  } catch {
    return false;
  }
}
