export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white/50 py-12">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <p className="font-display text-white tracking-widest text-sm">
            Royal Bagpipe Band & Academy
          </p>
          <p className="text-xs">
            © {new Date().getFullYear()} All Rights Reserved
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-5 text-center text-xs uppercase tracking-widest md:justify-end md:gap-8 md:text-sm">
          <a href="/bagpipe-music-india" className="hover:text-primary">Bagpipe Music Guide</a>
          <a href="/training" className="hover:text-primary">Bagpipe Training</a>
          <a href="/hire-bagpiper-india" className="hover:text-primary">Book a Band</a>
          <a href="/hire-bagpipe-band-gujarat" className="hover:text-primary">Gujarat Band Hire</a>
          <a href="/hire-bagpipe-band-punjab" className="hover:text-primary">Punjab Band Hire</a>
          <a href="https://share.google/rRJJbDrctGM5RMNVh" target="_blank" rel="noopener noreferrer" className="hover:text-primary">Find us on Google</a>
          <a href="/privacy-policy" className="hover:text-primary">Privacy Policy</a>
          <a href="/terms-conditions" className="hover:text-primary">Terms</a>
        </div>
      </div>
    </footer>
  );
}
