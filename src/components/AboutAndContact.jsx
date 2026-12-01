import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { useState } from "react";
import { APPS_SCRIPT_URL } from "./IndustriesAndJobs";

const WHY_US = [
  {
    title: "Industry Expertise",
    desc: "Deep recruitment experience across IT and non-IT sectors with domain-aligned hiring.",
  },
  {
    title: "Dedicated Consultants",
    desc: "Focused specialist recruiters who understand your team culture, stack, and urgency.",
  },
  {
    title: "Quick Turnaround",
    desc: "Fast, structured sourcing and screening without compromising candidate fit.",
  },
  {
    title: "Quality Assurance",
    desc: "Rigorous skill and background evaluation before profiles reach your hiring panel.",
  },
  {
    title: "Post-Placement Support",
    desc: "Consistent onboarding follow-ups and retention support after offer acceptance.",
  },
  {
    title: "Transparent Process",
    desc: "Clear stage updates, honest feedback loops, and predictable hiring milestones.",
  },
];

export default function AboutAndContact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    purpose: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      submitting ||
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      return;
    }

    setSubmitting(true);
    try {
      if (APPS_SCRIPT_URL) {
        await fetch(APPS_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            formType: "inquiry",
            ...formData,
          }),
        });
      }

      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        purpose: "",
        message: "",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Why Choose Us / About */}
      <section
        id="about"
        className="relative bg-[#050d22] text-white py-24 sm:py-28 px-4 sm:px-8 lg:px-14 border-t border-white/10"
      >
        <div className="max-w-[1320px] mx-auto space-y-14">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-orange-500">
              <span className="w-6 h-[1.5px] bg-orange-500" />
              <span>Why Maventica Solutions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.02em]">
              Built on speed, accountability, and{" "}
              <span className="text-orange-500">candidate fit</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_US.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="rounded-2xl bg-[#07193d]/55 hover:bg-[#081f4d] border border-white/10 hover:border-orange-500/40 p-6 sm:p-7 transition-all duration-300 space-y-3"
              >
                <div className="w-9 h-9 rounded-lg bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Request Talent */}
      <section
        id="contact"
        className="relative bg-[#040b1c] text-white py-24 sm:py-28 px-4 sm:px-8 lg:px-14 border-t border-white/10"
      >
        <div className="max-w-[1320px] mx-auto space-y-12">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-orange-500">
              <span className="w-6 h-[1.5px] bg-orange-500" />
              <span>Get In Touch</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.02em]">
              Hire top talent or{" "}
              <span className="text-orange-500">explore open roles</span>
            </h2>
            <p className="text-sm text-slate-300">
              Share your hiring requirements or recruitment inquiry—our team will connect promptly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 rounded-2xl bg-[#07193d]/65 border border-white/10 p-6 sm:p-8 space-y-5"
            >
              {submitted && (
                <div className="rounded-xl bg-emerald-500/15 border border-emerald-500/40 px-4 py-3 text-xs sm:text-sm text-emerald-300">
                  Thank you! Your message has been sent successfully. We will contact you soon!
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="w-full rounded-lg bg-[#040b1c] border border-white/15 focus:border-orange-500 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    className="w-full rounded-lg bg-[#040b1c] border border-white/15 focus:border-orange-500 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Your Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your Phone"
                    className="w-full rounded-lg bg-[#040b1c] border border-white/15 focus:border-orange-500 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Purpose *
                  </label>
                  <select
                    name="purpose"
                    required
                    value={formData.purpose}
                    onChange={handleChange}
                    className="w-full rounded-lg bg-[#040b1c] border border-white/15 focus:border-orange-500 px-3.5 py-2.5 text-sm text-white focus:outline-none transition"
                  >
                    <option value="">Select Purpose</option>
                    <option value="job-inquiry">Inquire About Jobs</option>
                    <option value="post-job">Post a Job</option>
                    <option value="services">Service Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Your Message *
                </label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  className="w-full rounded-lg bg-[#040b1c] border border-white/15 focus:border-orange-500 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none transition"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-orange-500 hover:bg-orange-400 disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider transition shadow-lg shadow-orange-500/25 cursor-pointer"
              >
                <span>{submitting ? "Sending..." : "Send Message"}</span>
                <Send className="w-4 h-4" />
              </button>
            </form>

            {/* Contact Details Card */}
            <div className="lg:col-span-5 rounded-2xl bg-[#07193d]/55 border border-white/10 p-6 sm:p-8 space-y-6">
              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-orange-400">
                    Phone
                  </h3>
                  <p className="text-sm text-slate-200 mt-1">+91 8796 050 490
                    <br /> +1 5162 269 968
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-orange-400">
                    Email
                  </h3>
                  <p className="text-sm text-slate-200 mt-1">
                    info@maventicasolutions.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-orange-400">
                    Office
                  </h3>
                  <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                    C 3628 Green Field Colony, Faridabad, Harayana, 121010
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-orange-400">
                    Hours
                  </h3>
                  <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                   9:00 AM – 6:00 PM EST (UTC-5) 
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#030814] text-slate-300 border-t border-white/10 py-14 px-4 sm:px-8 lg:px-14">
        <div className="max-w-[1320px] mx-auto space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <h4 className="text-base font-bold text-white">
                Maventica Solutions
              </h4>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                AI-enabled enterprise staffing and recruitment partner connecting top talent with scaling organizations.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-orange-400">
                Quick Links
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-sm">
                <li>
                  <a href="#home" className="hover:text-orange-400 transition">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-orange-400 transition">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#jobs" className="hover:text-orange-400 transition">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-orange-400 transition">
                    About
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-orange-400">
                Connect
              </h4>

              <div className="space-y-2.5 text-sm text-slate-300">
  <a
    href="https://www.linkedin.com/company/maventica-solutions/"
    target="_blank"
    rel="noreferrer"
    className="block w-fit hover:text-orange-400 transition"
  >
    LinkedIn
  </a>
  <a
    href="#contact"
    className="block w-fit hover:text-orange-400 transition"
  >
    Contact Us
  </a>
</div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>© 2026 Maventica Solutions. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#contact" className="hover:text-white transition">
                Privacy Policy
              </a>
              <a href="#contact" className="hover:text-white transition">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}