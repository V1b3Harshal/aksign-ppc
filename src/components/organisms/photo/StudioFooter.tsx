"use client";

import type { SharedContent } from "@/types/lp";
import { ImagePlaceholder } from "@/components/atoms/ImagePlaceholder";
import { SocialIcon } from "@/components/atoms/SocialIcon";
import { useLocale } from "@/lib/i18n";

type StudioFooterProps = {
  shared: SharedContent;
};

// Nav columns — labels pulled from i18n dict for EN/ES localization.
const columnDefs: { labelKey: string; href: string }[][] = [
  [
    { labelKey: "footer.nav.home", href: "/" },
    { labelKey: "footer.nav.work", href: "#work" },
    { labelKey: "footer.nav.about", href: "#about" },
  ],
  [
    { labelKey: "footer.nav.channelLetters", href: "#services" },
    { labelKey: "footer.nav.illuminated", href: "#services" },
    { labelKey: "footer.nav.vehicleWraps", href: "#services" },
  ],
  [
    { labelKey: "footer.nav.services", href: "#services" },
    { labelKey: "footer.nav.pricing", href: "#pricing" },
    { labelKey: "footer.nav.process", href: "#how-it-works" },
    { labelKey: "footer.nav.faq", href: "#faq" },
  ],
  [
    { labelKey: "footer.nav.contact", href: "#contact" },
    { labelKey: "footer.nav.privacy", href: "#privacy" },
    { labelKey: "footer.nav.terms", href: "#terms" },
  ],
];

/**
 * Footer — full-bleed background image with overlaid nav columns,
 * giant brand mark centered, copyright strip at the bottom. Inspired
 * by studio-lumio.com / props layout.
 */
export function StudioFooter({ shared }: StudioFooterProps) {
  const { t } = useLocale();
  const year = new Date().getFullYear();

  const socials = [
    {
      name: "instagram" as const,
      label: "Instagram",
      href: shared.nap.socials.instagram,
    },
    {
      name: "telegram" as const,
      label: "Telegram",
      href: shared.nap.socials.telegram,
    },
    {
      name: "whatsapp" as const,
      label: "WhatsApp",
      href: shared.nap.socials.whatsapp,
    },
  ];

  return (
    <footer
      id="page-footer"
      className="relative bg-gray-12 text-gray-1 overflow-hidden"
    >
      {/* Full-bleed background */}
      <div className="absolute inset-0">
        <ImagePlaceholder
          slot="footer-bg"
          src="/images/footer-bg.webp"
          aspect="wide"
          alt=""
          icon="Image"
          label="FOOTER · BACKGROUND"
          sizes="100vw"
          className="!rounded-none h-full w-full"
        />
      </div>

      {/* Dark scrim for text contrast */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/45 to-black/65"
      />

      <div className="relative mx-auto max-w-[1600px] px-6 md:px-10 lg:px-16 pt-16 md:pt-20 pb-8 md:pb-10 min-h-[80svh] flex flex-col">
        {/* Top — 4 columns of nav + right-aligned socials */}
        <div className="grid gap-8 md:gap-6 grid-cols-2 md:grid-cols-6 text-xs md:text-[13px] tracking-[0.12em] font-medium">
          {columnDefs.map((col, i) => (
            <ul key={i} className="flex flex-col gap-2.5">
              {col.map((item) => (
                <li key={item.labelKey}>
                  <a
                    href={item.href}
                    data-cursor="link"
                    className="inline-block hover:opacity-60 transition-opacity"
                  >
                    {t(item.labelKey as never)}
                  </a>
                </li>
              ))}
            </ul>
          ))}

          {/* Desktop socials — inside nav grid, right-aligned */}
          <ul className="hidden md:flex col-span-2 flex-wrap gap-3 justify-end items-start content-start">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  title={s.label}
                  aria-label={s.label}
                  data-cursor="link"
                  className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/15 backdrop-blur-md text-white hover:bg-white/25 transition-colors"
                >
                  <SocialIcon name={s.name} size={24} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex-1" aria-hidden />

        {/* Mobile socials — pinned above copyright */}
        <ul className="md:hidden flex gap-3 mb-8">
          {socials.map((s) => (
            <li key={`mb-${s.name}`}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                title={s.label}
                aria-label={s.label}
                data-cursor="link"
                className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/15 backdrop-blur-md text-white hover:bg-white/25 transition-colors"
              >
                <SocialIcon name={s.name} size={22} />
              </a>
            </li>
          ))}
        </ul>

        {/* Bottom — copyright strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-[11px] md:text-xs uppercase tracking-[0.18em] text-gray-3">
          <span className="tabular-nums">©{year} AK SIGN</span>
        </div>
      </div>
    </footer>
  );
}
