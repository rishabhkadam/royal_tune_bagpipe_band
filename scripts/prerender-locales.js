const fs = require("fs");
const path = require("path");

const projectRoot = path.resolve(__dirname, "..");
const outputDir = path.join(projectRoot, "build");
const baseHtml = fs.readFileSync(path.join(outputDir, "index.html"), "utf8");
const routeBaseHtml = baseHtml
  .replace(/<link data-rh="true" rel="canonical"[^>]*\/>/g, "")
  .replace(/<link data-rh="true" rel="alternate"[^>]*\/>/g, "");
const assets = JSON.parse(fs.readFileSync(path.join(outputDir, "asset-manifest.json"), "utf8")).files;
const localeSource = fs.readFileSync(path.join(projectRoot, "src", "locales.js"), "utf8")
  .replace("export const localeList =", "const localeList =")
  .replace("export const localizedNav =", "const localizedNav =")
  .replace("export const localizedSections =", "const localizedSections =")
  .replace("export const localizedHome =", "const localizedHome =");
const { localeList, localizedHome } = Function(`${localeSource}\nreturn { localeList, localizedHome };`)();
const regionalSource = fs.readFileSync(path.join(projectRoot, "src", "regionalHirePages.js"), "utf8")
  .replace("export const regionalHirePages =", "const regionalHirePages =");
const { regionalHirePages } = Function(`${regionalSource}\nreturn { regionalHirePages };`)();
const regionalTranslationsSource = fs.readFileSync(path.join(projectRoot, "src", "regionalPageTranslations.js"), "utf8")
  .replace("export const regionalPageTranslations =", "const regionalPageTranslations =");
const { regionalPageTranslations } = Function(`${regionalTranslationsSource}\nreturn { regionalPageTranslations };`)();
const siteUrl = "https://royalbagpipeacademy.online";
const studentsImage = assets["static/media/bagpipe01.jpeg"];
const bandImage = assets["static/media/bagpipe03.jpeg"];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[character]));
}

function replaceMeta(html, attribute, value, content) {
  const tag = new RegExp(`<meta\\b(?=[^>]*\\b${attribute}="${value}")[^>]*\\/?\\s*>`);
  return html.replace(tag, `<meta data-rh="true" ${attribute}="${value}" content="${escapeHtml(content)}" />`);
}

function replaceSocialMeta(html, title, description) {
  return replaceMeta(replaceMeta(replaceMeta(html, "property", "og:title", title), "property", "og:description", description), "name", "twitter:card", "summary_large_image")
    .replace('<meta data-rh="true" name="twitter:card" content="summary_large_image" />', `<meta data-rh="true" name="twitter:card" content="summary_large_image" /><meta data-rh="true" name="twitter:title" content="${escapeHtml(title)}" /><meta data-rh="true" name="twitter:description" content="${escapeHtml(description)}" /><meta data-rh="true" name="twitter:image" content="${siteUrl}/hero512.png" />`);
}

function renderStaticPage({ title, description, canonical, content, schema, type = "website" }) {
  let html = routeBaseHtml
    .replace(/<title(?:\s+data-rh="true")?>[\s\S]*?<\/title>/, `<title data-rh="true">${escapeHtml(title)}</title>`)
    .replace(/<meta\b(?=[^>]*\bname="description")[^>]*\/?\s*>/, `<meta data-rh="true" name="description" content="${escapeHtml(description)}" />`)
    .replace(/<meta\b(?=[^>]*\bproperty="og:url")[^>]*\/?\s*>/, `<meta data-rh="true" property="og:url" content="${canonical}" />`);
  html = replaceSocialMeta(html, title, description)
    .replace(/<meta\b(?=[^>]*\bproperty="og:type")[^>]*\/?\s*>/, `<meta data-rh="true" property="og:type" content="${type}" />`)
    .replace("</head>", `<link data-rh="true" rel="canonical" href="${canonical}" /><link data-rh="true" rel="alternate" hreflang="x-default" href="${canonical}" /><script data-rh="true" type="application/ld+json">${JSON.stringify(schema)}</script></head>`)
    .replace('<div id="root"></div>', `<div id="root">${content}</div>`);
  return html;
}

function regionalServiceSchema(state, canonical) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Bagpipe band performances in ${state}, India`,
    serviceType: "Bagpipe band performance for events",
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed: { "@type": "AdministrativeArea", name: state, containedInPlace: { "@type": "Country", name: "India" } },
    url: canonical,
  };
}

function schemaScript(schema) {
  return `<script data-rh="true" type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

const organizationId = `${siteUrl}/#organization`;
const homepageContent = `<main>
  <section aria-labelledby="home-title"><h1 id="home-title">Professional Bagpipe Band &amp; Training Academy in India</h1><p>Royal Bagpipe Band &amp; Academy provides bagpipe performances for weddings, corporate events, school functions, and ceremonies across India. The academy also offers bagpipe training enquiries for new and developing players.</p><p><a href="/hire-bagpiper-india">Enquire about booking a bagpipe band</a> · <a href="/training">Explore bagpipe training</a></p><img src="${assets["static/media/bagpipe01.jpeg"]}" alt="Bagpipe students practising together in India" width="1600" height="900" /></section>
  <section><h2>Bagpipe band performances for events</h2><p>Discuss a performance for a wedding entrance or baraat, corporate event, school function, inauguration, or ceremony. Share the event date, city, venue, schedule, and preferred band size so availability and logistics can be discussed.</p><ul><li>Wedding entrances and processions</li><li>Corporate and formal events</li><li>School functions and cultural programmes</li><li>Inaugurations and ceremonies</li></ul><a href="/hire-bagpiper-india">View event booking information</a></section>
  <section><h2>Learn about bagpipe music</h2><p>A bagpipe uses a bag to maintain airflow to the melody pipe, while drones provide sustained notes. In a pipe band, bagpipes are commonly performed with drums.</p><a href="/bagpipe-music-india">Read the bagpipe music guide</a></section>
  <section><h2>Bagpipe academy and training</h2><p>Ask about beginner foundations, ongoing practice, ensemble skills, batch format, schedule, and fees.</p><a href="/training">View training information</a></section>
  <section><h2>Regional event enquiries</h2><p>Ask about bagpipe band availability in Gujarat and Punjab.</p><a href="/hire-bagpipe-band-gujarat">Gujarat</a> · <a href="/hire-bagpipe-band-punjab">Punjab</a></section>
</main>`;
const homeSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${siteUrl}/#webpage`,
  url: `${siteUrl}/`,
  name: "Professional Bagpipe Band & Training Academy in India",
  inLanguage: "en-IN",
  about: { "@id": organizationId },
  isPartOf: { "@id": `${siteUrl}/#website` },
};
fs.writeFileSync(path.join(outputDir, "index.html"), renderStaticPage({
  title: "Royal Bagpipe Band & Training Academy in India",
  description: "Book a professional bagpipe band for weddings, corporate events, school functions and ceremonies across India. Explore bagpipe training and music.",
  canonical: `${siteUrl}/`,
  content: homepageContent,
  schema: homeSchema,
}), "utf8");

const bookingSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Bagpipe band performances for events in India",
  serviceType: "Bagpipe band performance",
  provider: { "@id": organizationId },
  areaServed: { "@type": "Country", name: "India" },
  url: `${siteUrl}/hire-bagpiper-india`,
};
const bookingContent = `<main><header><h1>Hire a Professional Bagpipe Band in India</h1><p>Enquire about bagpipe performances for weddings, baraat processions, corporate events, school functions, inaugurations, and ceremonies. Availability, travel, and performance arrangements depend on your event details.</p><p><a href="tel:+919817196061">Call +91 981 719 6061</a> · <a href="https://wa.me/919817196061">Ask on WhatsApp</a></p></header>
  <p>Packages start from ₹15,000. Final quotes depend on event location, schedule, and performance requirements.</p>
  <section><h2>Events we can discuss</h2><ul><li>Wedding entrances and baraat processions</li><li>Corporate functions</li><li>School annual days and cultural programmes</li><li>Inaugurations and formal ceremonies</li></ul></section>
  <section><h2>Plan your event enquiry</h2><p>Include your event date, city, venue, performance duration, schedule, and preferred band size. For a procession, share the route and whether the band should move with guests. This helps the team discuss availability and practical arrangements.</p></section>
  <section><h2>Regional booking information</h2><p>See the regional pages for additional information and availability enquiries:</p><ul><li><a href="/hire-bagpipe-band-gujarat">Bagpipe band enquiries in Gujarat</a></li><li><a href="/hire-bagpipe-band-punjab">Bagpipe band enquiries in Punjab</a></li></ul></section>
  <p>Learn more about the instrument in our <a href="/bagpipe-music-india">bagpipe music guide</a>, or ask about <a href="/training">bagpipe training</a>.</p></main>`;
fs.writeFileSync(path.join(outputDir, "hire-bagpiper-india.html"), renderStaticPage({
  title: "Hire a Bagpipe Band in India | Royal Bagpipe Band & Academy",
  description: "Enquire about a bagpipe band for weddings, corporate events, school functions and ceremonies across India. Share your date, city and event details.",
  canonical: `${siteUrl}/hire-bagpiper-india`,
  content: bookingContent,
  schema: bookingSchema,
}), "utf8");

const trainingSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Bagpipe training enquiries",
  serviceType: "Bagpipe lessons and practice",
  provider: { "@id": organizationId },
  areaServed: { "@type": "Country", name: "India" },
  url: `${siteUrl}/training`,
};
const trainingContent = `<main><header><h1>Bagpipe Training Academy in India</h1><p>Enquire about learning bagpipes, guided practice, and ensemble skills. Ask the academy about current batch format, online or in-person availability, schedule, and fees.</p><a href="https://wa.me/919817196061">Ask about a training session</a></header>
  <section><h2>Training topics</h2><ul><li>Instrument setup and beginner foundations</li><li>Posture, airflow, and chanter fingering</li><li>Practice routines and tune learning</li><li>Timing and ensemble coordination</li><li>Marching and pipe band practice where available</li></ul></section>
  <section><h2>Before you enrol</h2><p>Share your experience level, preferred learning format, availability, and location. The academy can explain the current class format and help you decide whether it fits your goals.</p></section>
  <p>New to the instrument? Read the <a href="/bagpipe-music-india">guide to bagpipe music</a>. Looking for a band for an event? Visit <a href="/hire-bagpiper-india">event booking information</a>.</p></main>`;
fs.writeFileSync(path.join(outputDir, "training.html"), renderStaticPage({
  title: "Bagpipe Training Academy in India | Royal Bagpipe Academy",
  description: "Enquire about bagpipe lessons, guided practice and ensemble training in India. Ask about current class format, availability, schedule and fees.",
  canonical: `${siteUrl}/training`,
  content: trainingContent,
  schema: trainingSchema,
}), "utf8");

const guideSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Bagpipe Music in India: Performances, the Instrument & Learning",
  description: "A practical guide to bagpipe music, event performances, and learning the instrument in India.",
  mainEntityOfPage: `${siteUrl}/bagpipe-music-india`,
  author: { "@id": organizationId },
  publisher: { "@id": organizationId },
  inLanguage: "en-IN",
};
const guideContent = `<main><header><p>Royal Bagpipe Band &amp; Academy</p><h1>Bagpipe Music in India: Performances, the Instrument &amp; Learning</h1><p>Explore what gives bagpipe music its distinctive sound, how a pipe band can fit an event, and where to enquire about a performance or training.</p><p><a href="/hire-bagpiper-india">Enquire about event booking</a> · <a href="/training">Explore bagpipe training</a></p></header>
  <section><h2>What is a bagpipe?</h2><p>A bagpipe is a wind instrument that uses a bag as an air reservoir. The player supplies air by blowing or with bellows, then presses the bag to keep air flowing through the pipes. A melody pipe, called a chanter, plays the tune while one or more drones provide sustained notes underneath it.</p><p>In a pipe band, bagpipes are commonly performed with drums. The combination of melody, drones, and percussion creates a strong sound that can carry outdoors and suit processions, entrances, and formal ceremonies.</p></section>
  <section><h2>Where can bagpipe music be performed?</h2><p>Bagpipe bands are often booked for wedding entrances and baraat processions, corporate functions, school events, inaugurations, and ceremonial occasions. The setup depends on the venue, schedule, sound restrictions, and type of performance.</p><p>Before asking for availability, share your event date, city, venue type, duration, and schedule. For a procession, mention the route and whether the band needs to move with guests.</p><a href="/hire-bagpiper-india">See event booking information</a></section>
  <section><h2>How can you learn to play bagpipes?</h2><p>Beginners usually start with instrument setup, posture, steady airflow, and basic fingering on the chanter before moving on to tunes and ensemble practice. Progress depends on the learner and regular practice.</p><p>Ask about the current training format, location or online availability, schedule, and fees before enrolling.</p><a href="/training">View bagpipe training information</a></section>
  <section><h2>Common questions about bagpipe music</h2><h3>Is bagpipe music suitable for an indoor event?</h3><p>It can be considered, but sound levels, room size, venue rules, and performance format matter. Confirm these details with the venue and band.</p><h3>Can a bagpipe band perform while moving?</h3><p>Processions and moving entrances depend on the route, surface, crowd, and schedule. Share those details when you enquire.</p></section>
  <nav aria-label="Related pages"><a href="/hire-bagpipe-band-gujarat">Bagpipe band in Gujarat</a> · <a href="/hire-bagpipe-band-punjab">Bagpipe band in Punjab</a> · <a href="/">Home</a></nav></main>`;
fs.writeFileSync(path.join(outputDir, "bagpipe-music-india.html"), renderStaticPage({
  title: "Bagpipe Music in India: Events, Instrument & Training",
  description: "Learn how bagpipe music is made, where a pipe band can perform, and how to book a bagpipe band or enquire about training in India.",
  canonical: `${siteUrl}/bagpipe-music-india`,
  content: guideContent,
  schema: guideSchema,
  type: "article",
}), "utf8");

for (const locale of localeList.filter(({ code }) => code !== "en")) {
  const copy = localizedHome[locale.code];
  const canonical = `${siteUrl}${locale.prefix}`;
  const bookingUrl = `https://wa.me/919817196061?text=${encodeURIComponent(copy.book)}`;
  const trainingUrl = `https://wa.me/919817196061?text=${encodeURIComponent(copy.session)}`;
  const alternateLinks = localeList.map((item) =>
    `<link data-rh="true" rel="alternate" hreflang="${item.hreflang}" href="${siteUrl}${item.prefix || "/"}" />`,
  ).join("");
  const eventItems = copy.events.map((event) => `<li>${escapeHtml(event)}</li>`).join("");
  const htmlContent = `<main lang="${copy.lang}">
    <section><h1>${escapeHtml(copy.heading)}</h1><p>${escapeHtml(copy.subheading)}</p>
      <p><a href="${bookingUrl}">${escapeHtml(copy.book)}</a> · <a href="${trainingUrl}">${escapeHtml(copy.join)}</a></p>
      <figure><img src="${studentsImage}" alt="${escapeHtml(copy.imageAlt)}" width="1600" height="900" /><figcaption>${escapeHtml(copy.aboutTitle)}</figcaption></figure>
    </section>
    <section><h2>${escapeHtml(copy.aboutTitle)}</h2><p>${escapeHtml(copy.about)}</p></section>
    <section><h2>${escapeHtml(copy.servicesTitle)}</h2><h3>${escapeHtml(copy.eventsTitle)}</h3><ul>${eventItems}</ul>
      <h3>${escapeHtml(copy.trainingTitle)}</h3><p>${escapeHtml(copy.training)}</p><p><a href="${trainingUrl}">${escapeHtml(copy.session)}</a></p></section>
    <section><h2>${escapeHtml(copy.gallery)}</h2><img src="${bandImage}" alt="${escapeHtml(copy.imageAlt)}" width="1600" height="900" /></section>
  </main>`;

  let html = routeBaseHtml
    .replace('<html lang="en">', `<html lang="${copy.lang}">`)
    .replace(/<title(?:\s+data-rh="true")?>[\s\S]*?<\/title>/, `<title data-rh="true">${escapeHtml(copy.title)}</title>`)
    .replace(/<meta\b(?=[^>]*\bname="description")[^>]*\/?\s*>/, `<meta data-rh="true" name="description" content="${escapeHtml(copy.description)}" />`)
    .replace(/<meta\b(?=[^>]*\bproperty="og:url")[^>]*\/?\s*>/, `<meta data-rh="true" property="og:url" content="${canonical}" />`);
  html = replaceSocialMeta(html, copy.title, copy.description)
    .replace("</head>", `<link data-rh="true" rel="canonical" href="${canonical}" />${alternateLinks}<link data-rh="true" rel="alternate" hreflang="x-default" href="${siteUrl}/" /></head>`)
    .replace('<div id="root"></div>', `<div id="root">${htmlContent}</div>`);

  fs.writeFileSync(path.join(outputDir, `${locale.code}.html`), html, "utf8");
}

for (const page of Object.values(regionalHirePages)) {
  const canonical = `${siteUrl}/${page.slug}`;
  const localizedHreflang = page.slug.includes("gujarat") ? "gu-IN" : "pa-IN";
  const localizedUrl = `${siteUrl}/${localizedHreflang.slice(0, 2)}/${page.slug}`;
  const alternateLinks = `<link data-rh="true" rel="alternate" hreflang="en-IN" href="${canonical}" /><link data-rh="true" rel="alternate" hreflang="${localizedHreflang}" href="${localizedUrl}" /><link data-rh="true" rel="alternate" hreflang="x-default" href="${canonical}" />`;
  const bookingUrl = `https://wa.me/919817196061?text=${encodeURIComponent(page.whatsappMessage)}`;
  const events = page.events.map((event) => `<li>${escapeHtml(event)}</li>`).join("");
  const cities = page.cities.map((city) => `<li>${escapeHtml(city)}</li>`).join("");
  const faqs = page.faqs.map(([question, answer]) => `<details><summary>${escapeHtml(question)}</summary><p>${escapeHtml(answer)}</p></details>`).join("");
  const galleryImages = [
    [assets["static/media/wedding_entry.jpg"], "Wedding bagpipe band performance"],
    [assets["static/media/corporate_event.jpg"], "Bagpipe band at a corporate event"],
    [bandImage, page.imageAlt],
  ].map(([src, alt]) => `<img src="${src}" alt="${escapeHtml(alt)}" width="900" height="600" />`).join("");
  const htmlContent = `<main>
    <header><p>${escapeHtml(page.state)}, India</p><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.intro)}</p><p><a href="${bookingUrl}">${escapeHtml(page.cta)}</a> · <a href="tel:+919817196061">Call +91 981 719 6061</a></p></header>
    <section><h2>${escapeHtml(page.eventHeading)}</h2><p>Royal Bagpipe Band &amp; Academy provides coordinated pipe band performances for celebrations and formal events. Share your event details to discuss schedule and performance requirements.</p><ul>${events}</ul>${galleryImages}</section>
    <section><h2>${escapeHtml(page.cityHeading)}</h2><p>We provide nationwide event services and can discuss performances in these ${escapeHtml(page.state)} locations:</p><ul>${cities}</ul><p>${escapeHtml(page.cityNote)}</p></section>
    <section><h2>${escapeHtml(page.bookingHeading)}</h2><p>${escapeHtml(page.bookingText)}</p><a href="${bookingUrl}">${escapeHtml(page.cta)}</a></section>
    <section><h2>${escapeHtml(page.faqHeading)}</h2>${faqs}</section>
  </main>`;
  let html = routeBaseHtml
    .replace(/<title(?:\s+data-rh="true")?>[\s\S]*?<\/title>/, `<title data-rh="true">${escapeHtml(page.title)}</title>`)
    .replace(/<meta\b(?=[^>]*\bname="description")[^>]*\/?\s*>/, `<meta data-rh="true" name="description" content="${escapeHtml(page.description)}" />`)
    .replace(/<meta\b(?=[^>]*\bproperty="og:url")[^>]*\/?\s*>/, `<meta data-rh="true" property="og:url" content="${canonical}" />`);
  html = replaceSocialMeta(html, page.title, page.description)
  html = html
    .replace("</head>", `<link data-rh="true" rel="canonical" href="${canonical}" />${alternateLinks}${schemaScript(regionalServiceSchema(page.state, canonical))}</head>`)
    .replace('<div id="root"></div>', `<div id="root">${htmlContent}</div>`);
  fs.writeFileSync(path.join(outputDir, `${page.slug}.html`), html, "utf8");
}

for (const [region, translations] of Object.entries(regionalPageTranslations)) {
  const sourcePage = regionalHirePages[region];
  for (const [locale, copy] of Object.entries(translations)) {
    const canonical = `${siteUrl}/${locale}/${sourcePage.slug}`;
    const englishUrl = `${siteUrl}/${sourcePage.slug}`;
    const alternateLocale = locale === "gu" ? "gu-IN" : "pa-IN";
    const bookingUrl = `https://wa.me/919817196061?text=${encodeURIComponent(copy.whatsappMessage)}`;
    const events = copy.events.map((event) => `<li>${escapeHtml(event)}</li>`).join("");
    const cities = copy.cities.map((city) => `<li>${escapeHtml(city)}</li>`).join("");
    const faqs = copy.faqs.map(([question, answer]) => `<details><summary>${escapeHtml(question)}</summary><p>${escapeHtml(answer)}</p></details>`).join("");
    const images = [
      [assets["static/media/wedding_entry.jpg"], "Wedding bagpipe band performance"],
      [assets["static/media/corporate_event.jpg"], "Bagpipe band at a corporate event"],
      [bandImage, copy.imageAlt],
    ].map(([src, alt]) => `<img src="${src}" alt="${escapeHtml(alt)}" width="900" height="600" />`).join("");
    const content = `<main lang="${locale}">
      <header><p>${escapeHtml(copy.locationLabel)}</p><h1>${escapeHtml(copy.heading)}</h1><p>${escapeHtml(copy.intro)}</p><p><a href="${bookingUrl}">${escapeHtml(copy.cta)}</a> · <a href="tel:+919817196061">${escapeHtml(copy.call)}</a></p></header>
      <section><h2>${escapeHtml(copy.eventHeading)}</h2><p>${escapeHtml(copy.eventIntro)}</p><ul>${events}</ul>${images}</section>
      <section><h2>${escapeHtml(copy.cityHeading)}</h2><p>${escapeHtml(copy.cityIntro)}</p><ul>${cities}</ul><p>${escapeHtml(copy.cityNote)}</p></section>
      <section><h2>${escapeHtml(copy.bookingHeading)}</h2><p>${escapeHtml(copy.bookingText)}</p><a href="${bookingUrl}">${escapeHtml(copy.checkAvailability)}</a></section>
      <section><h2>${escapeHtml(copy.faqHeading)}</h2>${faqs}</section>
      <section><h2>${escapeHtml(copy.finalHeading)}</h2><p>${escapeHtml(copy.finalText)}</p><a href="${bookingUrl}">${escapeHtml(copy.cta)}</a></section>
    </main>`;
    const alternateLinks = `<link data-rh="true" rel="alternate" hreflang="en-IN" href="${englishUrl}" /><link data-rh="true" rel="alternate" hreflang="${alternateLocale}" href="${canonical}" /><link data-rh="true" rel="alternate" hreflang="x-default" href="${englishUrl}" />`;
    let html = routeBaseHtml
      .replace('<html lang="en">', `<html lang="${locale}">`)
      .replace(/<title(?:\s+data-rh="true")?>[\s\S]*?<\/title>/, `<title data-rh="true">${escapeHtml(copy.title)}</title>`)
      .replace(/<meta\b(?=[^>]*\bname="description")[^>]*\/?\s*>/, `<meta data-rh="true" name="description" content="${escapeHtml(copy.description)}" />`)
      .replace(/<meta\b(?=[^>]*\bproperty="og:url")[^>]*\/?\s*>/, `<meta data-rh="true" property="og:url" content="${canonical}" />`);
    html = replaceSocialMeta(html, copy.title, copy.description)
    html = html
      .replace("</head>", `<link data-rh="true" rel="canonical" href="${canonical}" />${alternateLinks}${schemaScript(regionalServiceSchema(sourcePage.state, canonical))}</head>`)
      .replace('<div id="root"></div>', `<div id="root">${content}</div>`);
    const localizedDirectory = path.join(outputDir, locale);
    fs.mkdirSync(localizedDirectory, { recursive: true });
    fs.writeFileSync(path.join(localizedDirectory, `${sourcePage.slug}.html`), html, "utf8");
  }
}
