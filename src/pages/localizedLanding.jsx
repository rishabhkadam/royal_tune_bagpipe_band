import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { WHATSAPP_NUMBER } from "../config";
import { localeList, localizedHome, localizedSections } from "../locales";
import studentsImage from "../assests/bagpipe01.jpeg";
import DeferredGallery from "../components/deferredGallery";
import Testimonials from "./testimonials";
import FAQ from "./faq";
import Contact from "./contact";

const SITE_URL = "https://royalbagpipeacademy.online";

export default function LocalizedLanding({ locale }) {
  const copy = localizedHome[locale];
  const sectionText = localizedSections[locale];
  const regionalLink = locale === "gu"
    ? { href: "/gu/hire-bagpipe-band-gujarat", label: "ગુજરાતમાં બેન્ડ બુક કરો" }
    : locale === "pa"
      ? { href: "/pa/hire-bagpipe-band-punjab", label: "ਪੰਜਾਬ ਵਿੱਚ ਬੈਂਡ ਬੁੱਕ ਕਰੋ" }
      : null;
  const localeInfo = localeList.find((item) => item.code === locale);
  const canonical = `${SITE_URL}${localeInfo.prefix || "/"}`;
  const dateLocale = localeInfo.hreflang;
  const nextMonth = new Date();
  nextMonth.setDate(1);
  nextMonth.setMonth(nextMonth.getMonth() + 1);
  const monthLabel = new Intl.DateTimeFormat(dateLocale, { month: "long", year: "numeric" }).format(nextMonth);
  const whatsappText = encodeURIComponent(`${copy.session}: ${monthLabel}. Royal Bagpipe Band & Academy.`);
  const eventBookingText = encodeURIComponent(copy.book);

  useEffect(() => {
    document.documentElement.lang = copy.lang;
    return () => { document.documentElement.lang = "en"; };
  }, [copy.lang]);

  return (
    <>
      <Helmet>
        <title>{copy.title}</title>
        <meta name="description" content={copy.description} />
        <link rel="canonical" href={canonical} />
        {localeList.map((item) => (
          <link key={item.code} rel="alternate" hrefLang={item.hreflang} href={`${SITE_URL}${item.prefix || "/"}`} />
        ))}
        <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}/`} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Royal Bagpipe Band & Academy" />
        <meta property="og:title" content={copy.title} />
        <meta property="og:description" content={copy.description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={`${SITE_URL}/hero512.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={copy.title} />
        <meta name="twitter:description" content={copy.description} />
        <meta name="twitter:image" content={`${SITE_URL}/hero512.png`} />
      </Helmet>

      <main lang={copy.lang}>
        <section id="hero" className="heroimage relative flex min-h-screen items-center justify-center pt-20">
          <div className="absolute inset-0" aria-hidden="true" />
          <div className="relative z-10 px-6 text-center">
            <h1 className="mb-6 font-[cinzel] text-4xl leading-tight tracking-wide text-white md:text-6xl">{copy.heading}</h1>
            <div className="mx-auto mb-6 h-1 w-40 bg-yellow-500" />
            <p className="mb-8 text-lg text-slate-200 md:text-xl">{copy.subheading}</p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${eventBookingText}`} target="_blank" rel="noopener noreferrer" className="cursor-pointer rounded bg-[#d4af37] px-8 py-3 font-bold text-[#1A2B4C] transition hover:scale-105">{copy.book}</a>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded border border-white px-8 py-3 font-semibold text-white transition hover:bg-white hover:text-[#1A2B4C]">{copy.join}<ArrowUpRight aria-hidden="true" size={18} /></a>
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-16 md:py-20" aria-labelledby="about-heading">
          <div className="mx-auto text-center">
            <h2 id="about-heading" className="mb-6 font-display font-[cinzel] text-3xl text-[#1A2B4C] md:text-4xl">{copy.aboutTitle}</h2>
            <div className="flex flex-col items-center gap-10 md:flex-row">
              <div className="md:w-1/2">
                <p className="mb-6 text-lg leading-relaxed text-slate-600">{copy.about}</p>
                <p className="mb-6 text-lg leading-relaxed text-slate-600">{copy.training}</p>
              </div>
              <div className="flex justify-center md:w-1/2">
                <img src={studentsImage} alt={copy.imageAlt} width="1200" height="800" loading="lazy" className="h-auto w-full max-w-md rounded-lg shadow-lg md:max-w-full" />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 px-4 py-20" id="training">
          <div className="mx-auto mb-16 text-center">
            <h2 id="services" className="mb-4 font-display text-3xl text-[#1A2B4C]">{copy.servicesTitle}</h2>
            <p className="mx-auto max-w-2xl text-slate-600">{copy.subheading}</p>
          </div>
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
            <article className="rounded-lg border-l-4 border-primary bg-white p-8 text-slate-600 shadow-lg md:col-span-2">
              <h3 className="mb-4 font-display text-2xl text-[#1A2B4C]">{copy.eventsTitle}</h3>
              <ul className="grid list-disc gap-3 pl-5 md:grid-cols-2">{copy.events.map((event) => <li key={event}>{event}</li>)}</ul>
              {regionalLink && <a href={regionalLink.href} className="mt-6 inline-flex font-semibold text-[#765800] underline decoration-[#d4af37] underline-offset-4">{regionalLink.label}<ArrowUpRight aria-hidden="true" size={17} className="ml-1" /></a>}
            </article>
            <article className="rounded-lg border-l-4 border-primary bg-white p-8 text-slate-600 shadow-lg">
              <h3 className="mb-4 font-display text-2xl text-[#1A2B4C]">{sectionText.person}</h3>
              <p className="leading-relaxed">{copy.training}</p>
            </article>
            <article className="rounded-lg border-l-4 border-primary bg-white p-8 text-slate-600 shadow-lg">
              <h3 className="mb-4 font-display text-2xl text-[#1A2B4C]">{sectionText.online}</h3>
              <p className="leading-relaxed">{copy.training}</p>
            </article>
          </div>
          <div className="mx-auto mt-14 max-w-3xl rounded-2xl border border-primary/30 bg-white px-6 py-8 text-center shadow-lg md:px-10">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-royal-blue"><CalendarDays aria-hidden="true" size={24} /></div>
            <h3 className="font-display text-2xl text-royal-blue md:text-3xl">{copy.trainingTitle}</h3>
            <p className="mx-auto mt-3 max-w-xl text-slate-600">{copy.session}: {monthLabel}. {copy.training}</p>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`} target="_blank" rel="noopener noreferrer" aria-label={`${copy.session} ${monthLabel}`} className="group mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-royal-blue px-7 py-3 font-semibold text-white shadow-md transition duration-200 hover:-translate-y-1 hover:bg-slate-800 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"><CalendarDays aria-hidden="true" size={19} />{copy.session}<ArrowUpRight aria-hidden="true" size={18} /></a>
          </div>
        </section>

        <DeferredGallery title={copy.gallery} imageAlt={copy.imageAlt} />
        <Testimonials content={sectionText} />
        <FAQ content={sectionText} />
        <Contact content={sectionText} />
      </main>
    </>
  );
}
