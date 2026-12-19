import { Link as RouterLink } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { localeList } from "../locales";
export default function Home() {
  return (
    <>
      <Helmet>
        <title>Royal Bagpipe Band &amp; Training Academy in India</title>
        <meta name="description" content="Book a professional bagpipe band for weddings, corporate events, school functions and ceremonies across India. Explore Royal Bagpipe Academy training." />
        <link rel="canonical" href="https://royalbagpipeacademy.online/" />
        {localeList.map((locale) => <link key={locale.code} rel="alternate" hrefLang={locale.hreflang} href={`https://royalbagpipeacademy.online${locale.prefix || "/"}`} />)}
        <link rel="alternate" hrefLang="x-default" href="https://royalbagpipeacademy.online/" />
        <meta property="og:title" content="Royal Bagpipe Band & Training Academy in India" />
        <meta property="og:description" content="Professional bagpipe performances for events and structured training across India." />
        <meta property="og:url" content="https://royalbagpipeacademy.online/" />
        <meta property="og:image" content="https://royalbagpipeacademy.online/hero512.png" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Royal Bagpipe Band & Training Academy in India" />
        <meta name="twitter:description" content="Professional bagpipe performances for events and structured training across India." />
        <meta name="twitter:image" content="https://royalbagpipeacademy.online/hero512.png" />
      </Helmet>
      <section
        id="hero"
        className="heroimage relative min-h-screen pt-20 flex items-center justify-center"
      >
        {/* Overlay */}
        <div className="absolute inset-0"></div>

        <div className="relative z-10 text-center px-6 ">
          <h1 className="font-[cinzel] text-4xl md:text-6xl text-white mb-6 tracking-wide leading-tight">
            Professional Bagpipe Band &amp; Training Academy in India
          </h1>

          <div className="w-40 h-1 bg-yellow-500 mx-auto mb-6"></div>

          <p className="text-lg md:text-xl text-slate-300 mb-8">
            Royal Bagpipe Band & Academy provides bagpipe performances for
            weddings, corporate events, school functions and ceremonies across
            India, alongside bagpipe training for new and developing players.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <RouterLink
              to="/hire-bagpiper-india"
              className="bg-[#d4af37] text-[#1A2B4C] px-8 py-3 rounded font-bold cursor-pointer hover:scale-105 transition"
            >
              BOOK US
            </RouterLink>

            <a
              href="/#training"
              className="border border-white text-white px-8 py-3 rounded font-semibold cursor-pointer hover:bg-white hover:text-[#1A2B4C] transition"
            >
              JOIN NOW
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
