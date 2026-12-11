import Link from "next/link";
import { wordmarkFont } from "@/lib/fonts";

const CONTACT_EMAIL = "emily.meden@gmail.com";
// Aicarus company page; the LinkedIn link shows only when this is set.
const LINKEDIN_URL = "https://www.linkedin.com/company/aicarus-co/";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-10 bg-[#0a1f44] text-white">
      {/* thin brand accent along the top edge */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[var(--aicarus-blue)] via-[var(--aicarus-blue-dark)] to-[var(--aicarus-accent)]" />

      <div className="mx-auto max-w-5xl px-6 py-14 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="max-w-sm">
            <Link
              href="/"
              className={`${wordmarkFont.className} text-[28px] tracking-[0.12em] text-white leading-none`}
            >
              Aicarus
            </Link>
            <p className="mt-4 text-sm leading-6 text-white/65">
              Making AI policy technically grounded and enforceable
            </p>
          </div>

          {/* Contact */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">
              Contact
            </div>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-4 inline-block text-[15px] text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              {CONTACT_EMAIL}
            </a>

            {/* Social links: icon only, the standard footer pattern */}
            {LINKEDIN_URL && (
              <div className="mt-6 flex items-center gap-4">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Aicarus on LinkedIn (opens in a new tab)"
                  title="LinkedIn"
                  className="text-white/80 transition-colors hover:text-white"
                >
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M20.45 2H3.55C2.7 2 2 2.7 2 3.55v16.9C2 21.3 2.7 22 3.55 22h16.9c.85 0 1.55-.7 1.55-1.55V3.55C22 2.7 21.3 2 20.45 2zM8.34 19.04H5.37V9.5h2.97v9.54zM6.85 8.2a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44zm12.2 10.84h-2.96v-4.64c0-1.1-.02-2.53-1.54-2.53-1.55 0-1.78 1.2-1.78 2.45v4.72H9.8V9.5h2.84v1.3h.04c.4-.75 1.37-1.54 2.81-1.54 3 0 3.56 1.98 3.56 4.55v5.23z" />
                  </svg>
                </a>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/45">
          © {year} Aicarus. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
