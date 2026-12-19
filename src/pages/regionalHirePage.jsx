import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight, CalendarDays, MapPin, Music2 } from "lucide-react";
import { WHATSAPP_NUMBER } from "../config";
import { regionalHirePages } from "../regionalHirePages";
import { regionalPageTranslations } from "../regionalPageTranslations";
import weddingImage from "../assests/wedding_entry.jpg";
import corporateImage from "../assests/corporate_event.jpg";
import bandImage from "../assests/bagpipe03.jpeg";

const SITE_URL = "https://royalbagpipeacademy.online";

export default function RegionalHirePage({ region, locale }) {
  const englishPage = regionalHirePages[region];
  const localizedCopy = locale ? regionalPageTranslations[region]?.[locale] : null;
  const page = { ...englishPage, ...localizedCopy };
  const pageLang = page.lang || "en";
  const englishUrl = `${SITE_URL}/${englishPage.slug}`;
  const localizedUrl = localizedCopy ? `${SITE_URL}/${locale}/${englishPage.slug}` : null;
  const canonical = localizedUrl || englishUrl;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(page.whatsappMessage)}`;
  const alternateLocale = region === "gujarat" ? "gu-IN" : "pa-IN";
  const localizedPath = `${region === "gujarat" ? "gu" : "pa"}/${englishPage.slug}`;
  const serviceImages = [
    { src: weddingImage, title: "Wedding entrances and baraat", alt: "Bagpipe band at a wedding entrance", width: 1000, height: 667 },
    { src: corporateImage, title: "Corporate events", alt: "Bagpipe band performance for a corporate event", width: 900, height: 900 },
    { src: bandImage, title: "School and ceremonial performances", alt: page.imageAlt, width: 1600, height: 900 },
  ];

  useEffect(() => {
    document.documentElement.lang = pageLang;
    return () => { document.documentElement.lang = "en"; };
  }, [pageLang]);

  return (
    <main lang={pageLang}>
      <Helmet>
        <title>{page.title}</title>
        <meta name="description" content={page.description} />
        <link rel="canonical" href={canonical} />
        {localizedCopy && <link rel="alternate" hrefLang="en-IN" href={englishUrl} />}
        {localizedCopy && <link rel="alternate" hrefLang={alternateLocale} href={localizedUrl} />}
        {localizedCopy && <link rel="alternate" hrefLang="x-default" href={englishUrl} />}
        {!localizedCopy && regionalPageTranslations[region] && <link rel="alternate" hrefLang="en-IN" href={englishUrl} />}
        {!localizedCopy && regionalPageTranslations[region] && <link rel="alternate" hrefLang={alternateLocale} href={`${SITE_URL}/${localizedPath}`} />}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={page.title} />
        <meta property="og:description" content={page.description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={`${SITE_URL}/hero512.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={page.title} />
        <meta name="twitter:description" content={page.description} />
        <meta name="twitter:image" content={`${SITE_URL}/hero512.png`} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Bagpipe band performances in ${page.state}, India`,
          serviceType: "Bagpipe band performance for events",
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: { "@type": "AdministrativeArea", name: page.state, containedInPlace: { "@type": "Country", name: "India" } },
          url: canonical,
        })}</script>
      </Helmet>

      <header className="bg-royal-blue px-6 pb-14 pt-36 text-center text-white">
        <p className="mb-4 inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-[#f0cf65]"><MapPin aria-hidden="true" size={16} /> {page.locationLabel || `${page.state}, India`}</p>
        <h1 className="mx-auto max-w-5xl font-display text-4xl md:text-5xl">{page.heading}</h1>
        <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-slate-100">{page.intro}</p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded bg-[#d4af37] px-7 py-3 font-bold text-[#1A2B4C] transition hover:-translate-y-0.5"><CalendarDays aria-hidden="true" size={18} />{page.cta}<ArrowUpRight aria-hidden="true" size={18} /></a>
          <a href="tel:+919817196061" className="inline-flex items-center justify-center gap-2 rounded border border-white px-7 py-3 font-semibold text-white transition hover:bg-white hover:text-[#1A2B4C]">{page.call || "Call +91 981 719 6061"}</a>
        </div>
      </header>

      <section className="bg-white px-5 py-16 md:py-20" aria-labelledby="event-types-heading">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <Music2 aria-hidden="true" className="mx-auto mb-4 text-[#a57d08]" size={32} />
            <h2 id="event-types-heading" className="font-display text-3xl text-[#1A2B4C] md:text-4xl">{page.eventHeading}</h2>
            <p className="mt-4 leading-relaxed text-slate-600">{page.eventIntro || "Royal Bagpipe Band & Academy provides coordinated pipe band performances for celebrations and formal events. Tell us about the occasion so we can discuss the right formation, schedule and arrival plan."}</p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {page.events.map((event) => <article key={event} className="rounded-xl border border-slate-200 bg-slate-50 p-6"><h3 className="text-lg font-semibold leading-relaxed text-[#1A2B4C]">{event}</h3><p className="mt-3 text-sm leading-relaxed text-slate-600">{page.eventCardText || `Ask about the event date, venue and performance requirements for ${page.state}.`}</p></article>)}
          </div>
        </div>
      </section>

      <section className="bg-slate-100 px-5 py-16 md:py-20" aria-label={`${page.state} performance photos`}>
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {serviceImages.map((image) => <figure key={image.title} className="overflow-hidden rounded-xl bg-white shadow-md"><img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" className="h-60 w-full object-cover" /><figcaption className="p-5 font-semibold text-[#1A2B4C]">{image.title}</figcaption></figure>)}
        </div>
      </section>

      <section className="bg-white px-5 py-16 md:py-20" aria-labelledby="cities-heading">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 id="cities-heading" className="font-display text-3xl text-[#1A2B4C] md:text-4xl">{page.cityHeading}</h2>
            <p className="mt-4 leading-relaxed text-slate-600">{page.cityIntro || `We provide nationwide event services and can discuss performances in these ${page.state} locations:`}</p>
            <ul className="mt-5 grid grid-cols-2 gap-3 text-slate-800">{page.cities.map((city) => <li key={city} className="flex items-center gap-2"><MapPin aria-hidden="true" size={16} className="shrink-0 text-[#a57d08]" />{city}</li>)}</ul>
            <p className="mt-5 text-sm leading-relaxed text-slate-500">{page.cityNote}</p>
          </div>
          <div className="rounded-2xl border border-[#d4af37]/50 bg-slate-50 p-7 md:p-9">
            <h2 className="font-display text-2xl text-[#1A2B4C]">{page.bookingHeading}</h2>
            <p className="mt-4 leading-relaxed text-slate-700">{page.bookingText}</p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#1A2B4C] px-6 py-3 font-semibold text-white transition hover:bg-slate-800"><CalendarDays aria-hidden="true" size={18} />{page.checkAvailability || "Check availability"}<ArrowUpRight aria-hidden="true" size={17} /></a>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-16 md:py-20" aria-labelledby="regional-faq-heading">
        <div className="mx-auto max-w-4xl">
          <h2 id="regional-faq-heading" className="mb-8 text-center font-display text-3xl text-[#1A2B4C] md:text-4xl">{page.faqHeading}</h2>
          <div className="space-y-4">{page.faqs.map(([question, answer]) => <details key={question} className="group rounded-lg border border-slate-200 bg-white p-5 shadow-sm"><summary className="cursor-pointer font-semibold leading-relaxed text-[#1A2B4C] marker:text-[#a57d08]">{question}</summary><p className="mt-3 leading-relaxed text-slate-600">{answer}</p></details>)}</div>
        </div>
      </section>

      <section className="bg-royal-blue px-5 py-14 text-center text-white">
        <h2 className="font-display text-3xl">{page.finalHeading || `Planning an event in ${page.state}?`}</h2>
        <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-slate-100">{page.finalText || "Share the date and location to ask about availability. We will confirm travel and performance details with you."}</p>
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded bg-[#d4af37] px-7 py-3 font-bold text-[#1A2B4C]">{page.cta}<ArrowUpRight aria-hidden="true" size={18} /></a>
      </section>
    </main>
  );
}
