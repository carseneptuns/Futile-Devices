
import { Link } from 'react-router-dom'

import { ARCHIVE_LINKS, MAIN_LINKS } from './navigation.js'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#164F9C] px-5 pb-10 pt-20 text-[#FFFBE5] sm:px-8 sm:pt-28">
      {/* Decorative elements */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#F3E64D]/20" />
      <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#F3E64D]/20" />

      <div className="relative mx-auto max-w-7xl">
        {/* Main title */}
        <div className="border-b border-white/20 pb-14 sm:pb-20">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-[#F3E64D]">
            Memories of summer · 1983
          </p>

          <h2 className="font-display text-[clamp(3.5rem,12vw,10rem)] font-bold leading-[0.8] tracking-[-0.07em] text-[#F3E64D]">
            Futile
            <br />
            <span className="italic font-normal text-[#FFFBE5]">
              Devices.
            </span>
          </h2>

          <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <p className="max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
              A little archive of love, longing, and the memories that
              never really leave us.
            </p>

            <span className="font-display text-lg italic text-[#F3E64D]">
              Somewhere in Northern Italy.
            </span>
          </div>
        </div>

        {/* Footer content */}
        <div className="grid gap-12 py-12 md:grid-cols-[1.5fr_1fr_1fr] md:gap-16">
          {/* About */}
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#F3E64D]">
              About this archive
            </p>

            <p className="max-w-sm text-sm leading-[1.9] text-white/70 sm:text-base">
              An unofficial reader’s and viewer’s archive for{' '}
              <cite className="text-[#FFFBE5]">
                Call Me by Your Name
              </cite>
              , the novel by André Aciman and its 2017 film adaptation.
              Not affiliated with the author, publisher, studio, or musicians.
            </p>
          </div>

          {/* Main navigation */}
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#F3E64D]">
              Explore
            </p>

            <ul className="space-y-3">
              {MAIN_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-2 text-base text-white/75 transition-colors duration-300 hover:text-[#F3E64D]"
                  >
                    <span className="h-px w-0 bg-[#F3E64D] transition-all duration-300 group-hover:w-4" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Archive navigation */}
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#F3E64D]">
              The archive
            </p>

            <ul className="space-y-3">
              {ARCHIVE_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-2 text-base text-white/75 transition-colors duration-300 hover:text-[#F3E64D]"
                  >
                    <span className="h-px w-0 bg-[#F3E64D] transition-all duration-300 group-hover:w-4" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom note */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/20 pt-6 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Futile Devices. An independent fan archive.
          </p>

          <p className="font-display text-sm italic text-[#F3E64D]/80">
            Is it better to speak or to die?
          </p>
        </div>
      </div>
    </footer>
  )
}
