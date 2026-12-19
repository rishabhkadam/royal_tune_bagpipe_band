import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const SITE_URL = "https://royalbagpipeacademy.online";

export default function BagpipeMusic() {
  return (
    <>
      <Helmet>
        <title>Bagpipe Music in India: Events, Instrument & Training</title>
        <meta name="description" content="Learn how bagpipe music is made, where a pipe band can perform, and how to book a bagpipe band or enquire about training in India." />
        <link rel="canonical" href={`${SITE_URL}/bagpipe-music-india`} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Bagpipe Music in India: Events, Instrument & Training" />
        <meta property="og:description" content="A practical guide to bagpipe music, pipe band performances, event bookings, and learning the instrument in India." />
        <meta property="og:url" content={`${SITE_URL}/bagpipe-music-india`} />
        <meta property="og:image" content={`${SITE_URL}/hero512.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Bagpipe Music in India: Events, Instrument & Training" />
        <meta name="twitter:description" content="A practical guide to bagpipe music, pipe band performances, event bookings, and learning the instrument in India." />
        <meta name="twitter:image" content={`${SITE_URL}/hero512.png`} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Bagpipe Music in India: Performances, the Instrument & Learning",
          description: "A practical guide to bagpipe music, event performances, and learning the instrument in India.",
          mainEntityOfPage: `${SITE_URL}/bagpipe-music-india`,
          author: { "@id": `${SITE_URL}/#organization` },
          publisher: { "@id": `${SITE_URL}/#organization` },
          inLanguage: "en-IN",
        })}</script>
      </Helmet>

      <main className="pt-20 text-royal-blue">
        <header className="bg-royal-blue px-6 py-16 text-center text-white md:py-24">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#f0cf65]">Royal Bagpipe Band &amp; Academy</p>
          <h1 className="mx-auto max-w-4xl font-display text-3xl leading-tight md:text-5xl">Bagpipe Music in India: Performances, the Instrument &amp; Learning</h1>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-slate-200">Explore what gives bagpipe music its distinctive sound, how a pipe band can fit an event, and where to enquire about a performance or training.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link className="rounded bg-[#d4af37] px-6 py-3 font-bold text-[#1A2B4C]" to="/hire-bagpiper-india">Enquire about event booking</Link>
            <Link className="rounded border border-white px-6 py-3 font-semibold text-white" to="/training">Explore bagpipe training</Link>
          </div>
        </header>

        <div className="mx-auto max-w-5xl space-y-12 px-5 py-14 leading-relaxed md:py-20">
          <section aria-labelledby="what-is-bagpipe">
            <h2 id="what-is-bagpipe" className="font-display text-2xl md:text-3xl">What is a bagpipe?</h2>
            <p className="mt-4 text-slate-700">A bagpipe is a wind instrument that uses a bag as an air reservoir. The player supplies air by blowing or with bellows, then presses the bag to keep air flowing through the pipes. A melody pipe, called a chanter, plays the tune while one or more drones provide sustained notes underneath it.</p>
            <p className="mt-4 text-slate-700">In a pipe band, bagpipes are commonly performed with drums. The combination of melody, drones, and percussion creates a strong sound that can carry outdoors and suit processions, entrances, and formal ceremonies.</p>
          </section>

          <section aria-labelledby="where-hear">
            <h2 id="where-hear" className="font-display text-2xl md:text-3xl">Where can bagpipe music be performed?</h2>
            <p className="mt-4 text-slate-700">Bagpipe bands are often booked for wedding entrances and baraat processions, corporate functions, school events, inaugurations, and ceremonial occasions. The right setup depends on the venue, route, timing, sound restrictions, and the type of entrance or performance you want.</p>
            <p className="mt-4 text-slate-700">Before asking for availability, share your event date, city, venue type, performance duration, and schedule. For a procession, also mention the route and whether the band needs to move with guests. These details help the band discuss logistics and an appropriate performance plan.</p>
            <Link className="mt-5 inline-block font-semibold text-royal-blue underline" to="/hire-bagpiper-india">See bagpipe band event services in India</Link>
          </section>

          <section aria-labelledby="learn-bagpipe">
            <h2 id="learn-bagpipe" className="font-display text-2xl md:text-3xl">How can you learn to play bagpipes?</h2>
            <p className="mt-4 text-slate-700">Beginners usually start by learning instrument setup, posture, steady airflow, and basic fingering on the chanter before moving on to tunes and ensemble practice. Regular guided practice helps build timing, tone, and coordination. The pace depends on the learner and how consistently they practise.</p>
            <p className="mt-4 text-slate-700">Royal Bagpipe Academy offers enquiries for bagpipe learning and practice. Ask about the current batch format, location or online availability, schedule, and fees before enrolling.</p>
            <Link className="mt-5 inline-block font-semibold text-royal-blue underline" to="/training">View bagpipe academy training information</Link>
          </section>

          <section aria-labelledby="booking-faq">
            <h2 id="booking-faq" className="font-display text-2xl md:text-3xl">Common questions about bagpipe music</h2>
            <div className="mt-5 space-y-6">
              <div><h3 className="font-semibold">Is bagpipe music suitable for an indoor event?</h3><p className="mt-2 text-slate-700">It can be considered for indoor events, but sound levels, room size, venue rules, and the performance format matter. Confirm these details with the venue and band before booking.</p></div>
              <div><h3 className="font-semibold">Can a bagpipe band perform while moving?</h3><p className="mt-2 text-slate-700">Pipe bands can perform for processions and moving entrances when the route, surface, crowd, and event schedule allow. Share the route and timing when you enquire.</p></div>
              <div><h3 className="font-semibold">How do I enquire about a performance or lessons?</h3><p className="mt-2 text-slate-700">Use the event booking page for performance enquiries or the training page for academy questions. Include your city and preferred date or learning schedule so the team can respond with relevant availability.</p></div>
            </div>
          </section>

          <nav aria-label="Related pages" className="flex flex-wrap gap-x-6 gap-y-3 border-t border-slate-200 pt-7">
            <Link className="font-semibold underline" to="/hire-bagpipe-band-gujarat">Bagpipe band in Gujarat</Link>
            <Link className="font-semibold underline" to="/hire-bagpipe-band-punjab">Bagpipe band in Punjab</Link>
            <Link className="font-semibold underline" to="/">Royal Bagpipe Band &amp; Academy home</Link>
          </nav>
        </div>
      </main>
    </>
  );
}
