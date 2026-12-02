import { useState } from "react";
import {
  Mail,
  Download,
  ExternalLink,
  ArrowUpRight,
  Copy,
  Check,
  Send,
  MapPin,
  Phone,
  AlertCircle,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../../assets/BrandIcons";
import { profileData } from "../../data/index";
import type { ContactSectionProps } from "../../types/portfolio";
import Reveal from "../ui/Reveal";

 function ContactSection({
  theme,
  showToast,
  handleDownloadResume,
}: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formError, setFormError] = useState<string | null>(null);

  const {
    emailAddress,
    phoneNumber,
    locationText,
    linkedinUrl,
    githubUrl,
  } = profileData || {};

  // Copy email handler
  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(emailAddress);
    setCopiedEmail(true);
    showToast(`Email copied: ${emailAddress}`);
    window.setTimeout(() => setCopiedEmail(false), 2500);
  };

  // Build formatted subject & body for email links
  const buildEmailParams = () => {
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    const subject =
      formData.subject.trim() ||
      `Portfolio Inquiry from ${trimmedName || "Visitor"}`;
    const body = `Hi Dhanalakshmi,\n\n${trimmedMessage}\n\n---\nFrom: ${trimmedName}\nReply-to: ${trimmedEmail}`;

    return { subject, body };
  };

  // Validate fields & open default email app with pre-filled email
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || trimmedName.length < 2) {
      setFormError("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError("Please enter a valid email address.");
      return;
    }
    if (!trimmedMessage || trimmedMessage.length < 10) {
      setFormError("Please enter a message (at least 10 characters).");
      return;
    }

    const { subject, body } = buildEmailParams();
    window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    showToast("Opening your email app with your pre-filled message...");
  };

  const { subject: gmailSubject, body: gmailBody } = buildEmailParams();
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    emailAddress
  )}&su=${encodeURIComponent(gmailSubject)}&body=${encodeURIComponent(gmailBody)}`;

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 border-t border-zinc-800/50"
    >
      <Reveal>
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-sky-400">
            05 // Get In Touch
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
            Let’s Build Something Scalable Together
          </h2>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Direct Contact & Social Cards */}
        <Reveal delay={80} className="lg:col-span-5 space-y-4">
          <p
            className={`text-sm sm:text-base leading-relaxed ${theme.mutedText}`}
          >
            I’m currently open to Senior Frontend Engineer and Full-Stack
            React/TypeScript opportunities. Whether you have a role in mind or
            want to discuss frontend architecture, feel free to reach out.
          </p>

          {/* Email Copy Card */}
          <div
            className={`p-4 rounded-2xl border flex items-center justify-between ${theme.cardStatic}`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="truncate">
                <div className="text-xs font-mono text-zinc-400">EMAIL</div>
                <div className="text-sm font-medium truncate">
                  {emailAddress}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className={`ml-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors shrink-0 ${
                copiedEmail
                  ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-400"
                  : `${theme.subtleBg} hover:border-sky-400/50`
              }`}
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>

          {/* Phone & Location Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div
              className={`p-4 rounded-2xl border flex items-center gap-3 ${theme.cardStatic}`}
            >
              <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-mono text-zinc-400">PHONE</div>
                <div className="text-xs sm:text-sm font-mono font-medium truncate">
                  {phoneNumber}
                </div>
              </div>
            </div>

            <div
              className={`p-4 rounded-2xl border flex items-center gap-3 ${theme.cardStatic}`}
            >
              <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400 shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-mono text-zinc-400">
                  LOCATION
                </div>
                <div className="text-xs sm:text-sm font-medium truncate">
                  {locationText}
                </div>
              </div>
            </div>
          </div>

          {/* LinkedIn & GitHub Cards */}
          <div className="grid grid-cols-2 gap-3">
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className={`p-4 rounded-2xl border flex items-center justify-between transition-all ${theme.card}`}
            >
              <div className="flex items-center gap-2.5">
                <LinkedinIcon className="w-5 h-5 text-sky-400" />
                <span className="text-sm font-semibold">LinkedIn</span>
              </div>
              <ExternalLink className="w-4 h-4 text-zinc-500" />
            </a>

            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className={`p-4 rounded-2xl border flex items-center justify-between transition-all ${theme.card}`}
            >
              <div className="flex items-center gap-2.5">
                <GithubIcon className="w-5 h-5" />
                <span className="text-sm font-semibold">GitHub</span>
              </div>
              <ExternalLink className="w-4 h-4 text-zinc-500" />
            </a>
          </div>

          {/* Resume Download Card */}
          <button
            type="button"
            onClick={handleDownloadResume}
            className="w-full p-4 rounded-2xl bg-gradient-to-r from-sky-400/15 to-emerald-400/15 border border-sky-400/30 hover:border-sky-400 flex items-center justify-between transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-sky-400 text-zinc-950">
                <Download className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-sm font-bold">
                  Download Resume (6.7+ Yrs)
                </div>
                <div className="text-xs font-mono text-zinc-400">
                  Dhanalakshmi_6+_Resume.pdf
                </div>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-sky-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </Reveal>

        {/* Right Interactive Email Form */}
        <Reveal
          delay={160}
          className={`lg:col-span-7 p-6 sm:p-8 rounded-2xl border ${theme.cardStatic}`}
        >
          <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-mono uppercase tracking-wider mb-1.5 text-zinc-400"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Jane Doe"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none transition-colors ${theme.input}`}
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-mono uppercase tracking-wider mb-1.5 text-zinc-400"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="jane@company.com"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none transition-colors ${theme.input}`}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-mono uppercase tracking-wider mb-1.5 text-zinc-400"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                placeholder="Senior Frontend Role / Project Inquiry"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none transition-colors ${theme.input}`}
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono uppercase tracking-wider mb-1.5 text-zinc-400"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Tell me about your team, project, or opportunity..."
                className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none transition-colors resize-none ${theme.input}`}
              />
            </div>

            {formError && (
              <p
                role="alert"
                className="flex items-center gap-2 text-xs font-mono text-rose-400 bg-rose-500/10 border border-rose-500/20 px-3 py-2 rounded-lg"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-sky-400 text-zinc-950 hover:bg-sky-300 active:scale-[0.98] transition-all shadow-lg shadow-sky-500/20"
              >
                <Send className="w-4 h-4" />
                Send Email
              </button>

              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noreferrer"
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-medium border transition-colors ${theme.subtleBg} hover:border-sky-400/50`}
              >
                <Mail className="w-4 h-4 text-emerald-400" />
                Compose in Gmail
              </a>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export default ContactSection;
