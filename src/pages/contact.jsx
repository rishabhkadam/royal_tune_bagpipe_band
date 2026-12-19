import {
  // Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import { useState } from "react";
import { WHATSAPP_NUMBER } from "../config";

export default function Contact({ content }) {
  const labels = content || {
    contactTitle: "CONNECT WITH THE ACADEMY",
    contactText: "Have questions about our training programs or want to book the band for an upcoming royal event? Our team is ready to assist you.",
    follow: "Follow Us",
    formTitle: "CONTACT US",
    fullName: "Full Name",
    phone: "Mobile Number",
    email: "Email",
    message: "Your Message",
    send: "Send Inquiry",
  };
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = (e) => {
    setForm((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));
  };

  function sendToWhatsapp(name, email, mobile, message) {
    const whatsappMessage = `New Website Inquiry 🚀
Name: ${name}
Mobile: ${mobile}
Email: ${email}
Message: ${message}`;

    const encodedMessage = encodeURIComponent(whatsappMessage);

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`,
      "_blank",
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError(false);
    sendToWhatsapp(form.name, form.email, form.phone, form.message);

    try {
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbwzTPsYWeURuMB_ovdL3CsxaYdJ4MzL-SitOScldDIYCeY6aJyHkT6ale-5Ij6NVxLbug/exec",
        {
          method: "POST",
          body: JSON.stringify(form),
        },
      );
      if (!response.ok) throw new Error("Inquiry service returned an error");
      setForm({
        name: "",
        email: "",
        phone: "",
        message: "",
      });

      setSuccess(true);
    } catch {
      setSuccess(false);
      setError(true);
    }

    setLoading(false);
  };

  return (
    <section className="py-24 bg-royal-blue text-white" id="contact">
      <div className="mx-7 px-4 grid lg:grid-cols-2 gap-16">
        {/* Left Info Section */}
        <div>
          <h2 className="font-display gold-gradient-text text-4xl mb-6">
            {labels.contactTitle}
          </h2>

          <p className="text-slate-300 mb-6">
            {labels.contactText}
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Phone className="text-primary" size={22} />
              <a
                href="tel:+919817196061"
                className="hover:text-primary underline"
              >
                +91 981 719 6061
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="text-primary" size={22} />
              <a href="mailto:Dhuria.panky@gmail.com" className="hover:text-primary underline">Dhuria.panky@gmail.com</a>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="text-primary" size={22} />
              <span>Haryana, India</span>
            </div>
          </div>

          {/* Social Media Links */}
          <div className="pt-6">
            <h3 className="text-lg font-semibold mb-3">{labels.follow}</h3>

            <div className="flex flex-wrap gap-4">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/royal_bagpipe_academy?igsh=c2Fvbm04NGk3MzJy"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2 rounded-lg text-white 
    bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 
    hover:scale-105 transition transform shadow-md"
              >
                <Instagram size={20} />
                Instagram
              </a>

              {/* Facebook */}
              {/* <a
                href="https://facebook.com/YOUR_FACEBOOK_PAGE"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2 rounded-lg text-white 
                  bg-[#1877F2] hover:bg-[#1664d9] 
                  hover:scale-105 transition transform shadow-md"
              >
                <Facebook size={20} />
                Facebook
              </a> */}

              {/* YouTube */}
              <a
                href="https://www.youtube.com/@royal_bagpipe_academy"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2 rounded-lg text-white 
                bg-[#C40000] hover:bg-[#a30000]
                hover:scale-105 transition transform shadow-md"
              >
                <Youtube size={20} />
                YouTube
              </a>
            </div>
          </div>
        </div>

        {/* Right Form Section */}
        <div className="bg-white p-8 rounded-xl text-slate-900 shadow-xl">
          <h3 className="font-display text-2xl text-royal-blue mb-6">
            {labels.formTitle}
          </h3>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              type="text"
              className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder={labels.fullName}
              aria-label={labels.fullName}
              autoComplete="name"
            />

            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder={labels.phone}
              aria-label={labels.phone}
            />

            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              type="email"
              className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder={labels.email}
              aria-label={labels.email}
              autoComplete="email"
            />

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows="4"
              className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder={labels.message}
              aria-label={labels.message}
            />

            {/* Submit Button */}
            {error && <p role="alert" className="text-red-700 text-sm">We couldn’t confirm the web form submission. Please send your inquiry in the WhatsApp tab that opened, or call us directly.</p>}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded flex justify-center items-center gap-2 transition font-semibold
                ${
                  loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-royal-blue hover:bg-slate-800 text-white"
                }`}
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8z"
                    ></path>
                  </svg>
                  Sending...
                </>
              ) : (
                labels.send
              )}
            </button>

            {/* Success Message */}
            {success && (
              <div className="text-green-600 text-sm mt-3">
                Inquiry submitted successfully!
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
