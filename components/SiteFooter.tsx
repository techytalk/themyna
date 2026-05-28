import Link from "next/link";

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="relative scroll-mt-20 bg-myna-purple-deep text-white"
      style={{
        backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)`,
        backgroundSize: "14px 14px",
      }}
    >
      <div className="relative -mt-px leading-[0] text-myna-purple-deep">
        <svg
          className="block w-full text-white"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <path
            fill="currentColor"
            d="M0,32L60,28C120,24,240,16,360,21.3C480,27,600,37,720,37.3C840,37,960,27,1080,21.3C1200,16,1320,16,1380,16L1440,16L1440,0L0,0Z"
          />
        </svg>
      </div>

      <div className="relative z-[1] mx-auto max-w-6xl px-4 pb-8 pt-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 py-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide">
              Address
              <span className="ml-2 inline-block h-px w-8 align-middle bg-white/50" />
            </h3>
            <ul className="mt-6 space-y-4 text-sm text-white/85">
              <li className="flex gap-3">
                <span className="mt-0.5 shrink-0" aria-hidden>
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 21s-7-5.3-7-11a7 7 0 1114 0c0 5.7-7 11-7 11z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <span>
                  Myna Solutions Inc
                  <br />
                  16192 Coastal Highway, Lewes, DE 19958
                </span>
              </li>
              <li className="flex gap-3">
                <span className="shrink-0" aria-hidden>
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                </span>
                <a href="mailto:Hr@themyna.com" className="hover:text-myna-gold">
                  Hr@themyna.com
                </a>
              </li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 text-white transition hover:bg-white/10"
                aria-label="X (Twitter)"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 text-white transition hover:bg-white/10"
                aria-label="Facebook"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide">
              Quick link
              <span className="ml-2 inline-block h-px w-8 align-middle bg-white/50" />
            </h3>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                ["Home", "#home"],
                ["About Us", "#about"],
                ["Contact Us", "#contact"],
                ["Services", "#services"],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-white/85 hover:text-myna-gold">
                    <span className="mr-2 text-myna-gold">&gt;</span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-sm font-bold uppercase tracking-wide">
              TheMyna
              <span className="ml-2 inline-block h-px w-8 align-middle bg-white/50" />
            </h3>
            <p className="mt-6 text-sm leading-relaxed text-white/85">
              If you need expert IT advice, you are welcome to contact us.
            </p>
            <p className="mt-6 flex items-center gap-3 text-sm">
              <span aria-hidden>
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.44 12.44 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.44 12.44 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
              </span>
              <a href="tel:+14706605571" className="hover:text-myna-gold">
                +1 (470) 660-5571
              </a>
            </p>
          </div>
        </div>

        <div className="border-t border-white/15 py-6">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-white/75 sm:flex-row">
            <p>
              ©{" "}
              <Link href="#home" className="underline decoration-white/40 underline-offset-2 hover:text-white">
                TheMyna
              </Link>{" "}
              © {new Date().getFullYear()} All Right Reserved.
            </p>
            <Link href="#contact" className="hover:text-myna-gold">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
