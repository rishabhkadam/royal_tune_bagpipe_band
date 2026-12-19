import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, Languages, Menu, X } from "lucide-react";
import { localeList, localizedNav } from "../locales";

function LanguagePicker({ id, value, label, onChange, compact = false }) {
  return (
    <div className={`relative inline-flex shrink-0 items-center ${compact ? "w-[116px]" : "w-[144px]"}`}>
      <label className="sr-only" htmlFor={id}>{label}</label>
      <Languages aria-hidden="true" size={16} className="pointer-events-none absolute left-3 z-10 text-[#f0cf65]" />
      <select
        id={id}
        value={value}
        onChange={onChange}
        aria-label={label}
        className={`w-full appearance-none rounded-full border border-white/40 bg-[#101d36]/55 py-2 pl-9 pr-8 text-sm font-medium normal-case tracking-normal text-white shadow-md backdrop-blur-md transition-colors hover:border-[#f0cf65]/80 hover:bg-[#101d36]/75 focus:border-[#f0cf65] focus:outline-none focus:ring-2 focus:ring-[#f0cf65]/50 ${compact ? "text-ellipsis" : ""}`}
      >
        {localeList.map((item) => (
          <option key={item.code} value={item.code} className="bg-white text-[#1A2B4C]">{item.name}</option>
        ))}
      </select>
      <ChevronDown aria-hidden="true" size={15} className="pointer-events-none absolute right-3 text-white/90" />
    </div>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const activeLocale = location.pathname.split("/").filter(Boolean)[0] || "en";
  const labels = localizedNav[activeLocale] || localizedNav.en;
  const isLocalizedRoute = activeLocale !== "en" && Boolean(localizedNav[activeLocale]);
  const localeHome = localeList.find((item) => item.code === activeLocale)?.prefix || "/";
  const changeLanguage = (event) => {
    const selected = localeList.find((item) => item.code === event.target.value);
    if (selected) {
      const regionalPage = location.pathname.includes("hire-bagpipe-band-gujarat")
        ? { english: "/hire-bagpipe-band-gujarat", locale: "/gu/hire-bagpipe-band-gujarat", code: "gu" }
        : location.pathname.includes("hire-bagpipe-band-punjab")
          ? { english: "/hire-bagpipe-band-punjab", locale: "/pa/hire-bagpipe-band-punjab", code: "pa" }
          : null;
      const destination = regionalPage && (selected.code === "en" || selected.code === regionalPage.code)
        ? (selected.code === "en" ? regionalPage.english : regionalPage.locale)
        : selected.prefix || "/";
      navigate(destination);
      window.scrollTo({ top: 0, behavior: "auto" });
      setScrolled(false);
    }
    setIsOpen(false);
  };

  const followSection = (id) => (event) => {
    setIsOpen(false);
    if (location.pathname !== localeHome) {
      event.preventDefault();
      navigate(`${localeHome}#${id}`);
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 120);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 text-white transition-all duration-500 ${
        scrolled ? "bg-[#1A2B4C] shadow-xl" : "bg-transparent"
      }`}
    >
      <div className=" mx-auto px-4 flex justify-between h-20 items-center">
        {/* Logo */}
        <div className="flex items-center">
          <div className="rounded-full flex items-center justify-center pt-2">
            <img
              src="/hero512.png"
              alt="Royal Bagpipe Band and Academy logo"
              width={100}
              height={100}
              className="object-contain"
            />
          </div>
          <div>
            <p className="font-display text-xl tracking-wider gold-gradient-text">
              ROYAL BAGPIPE
            </p>
            <p className="text-[10px] uppercase tracking-[0.2em]">
              Band & Academy India
            </p>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center uppercase text-sm tracking-widest">
          <LanguagePicker id="desktop-language-picker" value={localeList.some((item) => item.code === activeLocale) ? activeLocale : "en"} label={labels.choose} onChange={changeLanguage} />
          <a
            href={isLocalizedRoute ? `${localeHome}#services` : "/training"}
            onClick={isLocalizedRoute ? followSection("services") : undefined}
            className="cursor-pointer hover:text-primary"
          >
            {labels.services}
          </a>

          <a
            href={`${localeHome}#gallery`}
            onClick={followSection("gallery")}
            className="cursor-pointer hover:text-primary"
          >
            {labels.gallery}
          </a>

          {!isLocalizedRoute && <a
            href="/#testimonials"
            onClick={followSection("testimonials")}
            className="cursor-pointer hover:text-primary"
          >
            {labels.reviews}
          </a>}

          {!isLocalizedRoute && <a
            href="/#faq"
            onClick={followSection("faq")}
            className="cursor-pointer hover:text-primary"
          >
            {labels.faq}
          </a>}

          <a
            href={isLocalizedRoute ? `${localeHome}#training` : "/#contact"}
            onClick={followSection(isLocalizedRoute ? "training" : "contact")}
            className="bg-[#d4af37] text-[#1A2B4C] px-6 py-2 rounded font-bold cursor-pointer hover:scale-105 transition"
          >
            {labels.join}
          </a>
        </div>

        {/* Mobile Right Side */}
        <div className="flex items-center space-x-3 md:hidden">
          <LanguagePicker id="mobile-language-picker" value={localeList.some((item) => item.code === activeLocale) ? activeLocale : "en"} label={labels.choose} onChange={changeLanguage} compact />
          <a
            href={isLocalizedRoute ? `${localeHome}#training` : "/#contact"}
            onClick={followSection(isLocalizedRoute ? "training" : "contact")}
            className="bg-[#d4af37] text-[#1A2B4C] px-2 py-2 rounded text-xs font-bold cursor-pointer hover:scale-105 transition text-center flex"
          >
            {labels.join}
          </a>

          <button
            type="button"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Animated Menu */}
      <div
        id="mobile-navigation"
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#1A2B4C] border-t border-primary/20 px-6 py-6 space-y-6 uppercase text-sm tracking-widest">
          <a
            href={isLocalizedRoute ? `${localeHome}#services` : "/training"}
            onClick={isLocalizedRoute ? followSection("services") : () => setIsOpen(false)}
            className="block cursor-pointer hover:text-primary"
          >
            {labels.services}
          </a>

          <a
            href={`${localeHome}#gallery`}
            onClick={followSection("gallery")}
            className="block cursor-pointer hover:text-primary"
          >
            {labels.gallery}
          </a>

          {!isLocalizedRoute && <a
            href="/#testimonials"
            onClick={followSection("testimonials")}
            className="block cursor-pointer hover:text-primary"
          >
            {labels.reviews}
          </a>}

          {!isLocalizedRoute && <a
            href="/#faq"
            onClick={followSection("faq")}
            className="block cursor-pointer hover:text-primary"
          >
            {labels.faq}
          </a>}
        </div>
      </div>
    </nav>
  );
}
