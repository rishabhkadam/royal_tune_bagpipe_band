import AboutImge from "../assests/aboutsection.jpg";

function About() {
  return (
    <section className="py-20 px-6 bg-white" id="about">
      <div className=" mx-auto text-center">
        {/* SEO Optimized H2 */}
        <h2 className="font-display gold-gradient-text font-[cinzel] text-3xl md:text-4xl text-[#1A2B4C] mb-6">
          About Royal Bagpipe Band & Academy
        </h2>
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* TEXT SECTION */}
          <div className="md:w-1/2">
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              Royal Bagpipe Band & Academy provides bagpipe band performances
              for weddings, corporate events, school functions, and ceremonies
              across India, as well as training for people learning the
              instrument.
            </p>

            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              Event bookings can be planned around the venue, schedule, and
              performance requirements. Training covers beginner foundations,
              continued practice, and ensemble skills; contact the academy to
              discuss the available format and current batches.
            </p>

            <p className="text-slate-600 text-lg leading-relaxed">
              Learn about the instrument and its music in our <a className="font-semibold text-royal-blue underline" href="/bagpipe-music-india">bagpipe music guide</a>, or explore <a className="font-semibold text-royal-blue underline" href="/training">bagpipe training</a> and <a className="font-semibold text-royal-blue underline" href="/hire-bagpiper-india">event booking across India</a>.
            </p>
          </div>

          {/* IMAGE SECTION */}
          <div className="md:w-1/2 flex justify-center">
            <img
              src={AboutImge}
              alt="Royal Bagpipe Band performing and training students in India"
              width={1200}
              height={800}
              loading="lazy"
              className="w-full max-w-md md:max-w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
