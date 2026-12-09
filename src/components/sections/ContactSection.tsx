import { useEffect, useState } from "react";
import {
  Mail,
  Download,
  ExternalLink,
  CheckCircle2,
  ArrowUpRight,
  Copy,
  Check,
  Send,
  MapPin,
  Phone,
  Loader2,
  AlertCircle,
  MessageSquare,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../../assets/BrandIcons";
import { profileData } from "../../data/index";
import type { ContactSectionProps } from "../../types/portfolio";
import Reveal from "../ui/Reveal";

function ContactSection({
  theme,
  showToast,
  handleDownloadResume,
  prefilledSubject,
}: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);

  const {
    emailAddress,
    phoneNumber,
    locationText,
    linkedinUrl,
    githubUrl,
    whatsappNumber,
  } = profileData || {};

  // Automatically fill the Subject input when user clicks "Discuss this service"
  useEffect(() => {
    if (prefilledSubject) {
      setFormData((prev) => ({ ...prev, subject: prefilledSubject }));
    }
  }, [prefilledSubject]);

  // Copy email address to clipboard
  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(emailAddress);
    setCopiedEmail(true);
    showToast(`Email copied: ${emailAddress}`);
    window.setTimeout(() => setCopiedEmail(false), 2500);
  };

  // Direct Email Delivery via FormSubmit (Zero API keys, no Outlook popup)
  const handleContactSubmit = async (e: React.FormEvent) => {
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

    setIsSubmitting(true);
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${emailAddress}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            _replyto: trimmedEmail,
            _subject:
              formData.subject.trim() ||
              `Portfolio Inquiry from ${trimmedName}`,
            message: trimmedMessage,
          }),
        },
      );

      const data = await response.json();
      if (!response.ok || data.success === "false") {
        throw new Error(
          data.message || "Could not send email. Please try again.",
        );
      }

      setFormSubmitted(true);
      showToast("Message sent directly to Dhanalakshmi!");
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : "Could not send your message right now. Please use WhatsApp or Gmail below.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Pre-filled Gmail web compose fallback URL
  // const gmailSubject =
  //   formData.subject.trim() ||
  //   `Portfolio Inquiry from ${formData.name.trim() || "Visitor"}`;
  // const gmailBody = `Hi Dhanalakshmi,\n\n${formData.message.trim()}\n\n---\nFrom: ${formData.name.trim()}\nReply-to: ${formData.email.trim()}`;
  // const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  //   emailAddress,
  // )}&su=${encodeURIComponent(gmailSubject)}&body=${encodeURIComponent(gmailBody)}`;

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 border-t border-zinc-800/50"
    >
      <Reveal>
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-sky-400">
            06 // Get In Touch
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
            Available immediately for{" "}
            <strong className="text-emerald-400 font-medium">
              freelance projects, contract engagements, and full-time Senior
              Frontend roles
            </strong>
            . Reach out directly via the form, WhatsApp, or email—I respond
            within a few hours.
          </p>

          {/* Direct WhatsApp & Gmail Quick-Action Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                "Hi Dhanalakshmi, I'd like to discuss a freelance project / frontend role.",
              )}`}
              target="_blank"
              rel="noreferrer"
              className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 hover:border-emerald-400 flex items-center justify-between transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-emerald-300">
                    WhatsApp Chat
                  </div>
                  <div className="text-[11px] font-mono text-zinc-400">
                    Instant reply
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                emailAddress,
              )}&su=${encodeURIComponent("Frontend Project / Role Inquiry")}`}
              target="_blank"
              rel="noreferrer"
              className="p-3.5 rounded-2xl bg-sky-500/15 border border-sky-500/35 hover:border-sky-400 flex items-center justify-between transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <Mail className="w-5 h-5 text-sky-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-sky-300">
                    Open in Gmail
                  </div>
                  <div className="text-[11px] font-mono text-zinc-400">
                    Direct email
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-sky-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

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

        {/* Right Interactive Contact Form */}
        <Reveal
          delay={160}
          className={`lg:col-span-7 p-6 sm:p-8 rounded-2xl border ${theme.cardStatic}`}
        >
          {formSubmitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Message Received!</h3>
              <p className={`text-sm max-w-md mx-auto ${theme.mutedText}`}>
                Thank you for reaching out,{" "}
                <span className="font-semibold">{formData.name}</span>. I’ll
                review your message and get back to you promptly.
              </p>
              <button
                onClick={() => {
                  setFormSubmitted(false);
                  setFormData({
                    name: "",
                    email: "",
                    subject: "",
                    message: "",
                  });
                }}
                className="mt-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold bg-sky-400 text-zinc-950 hover:bg-sky-300"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleContactSubmit}
              className="space-y-4"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider mb-1.5 text-zinc-400">
                    Your Name *
                  </label>
                  <input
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
                  <label className="block text-xs font-mono uppercase tracking-wider mb-1.5 text-zinc-400">
                    Email Address *
                  </label>
                  <input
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
                <label className="block text-xs font-mono uppercase tracking-wider mb-1.5 text-zinc-400">
                  Subject
                </label>
                <input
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
                <label className="block text-xs font-mono uppercase tracking-wider mb-1.5 text-zinc-400">
                  Message *
                </label>
                <textarea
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

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-sky-400 text-zinc-950 hover:bg-sky-300 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-lg shadow-sky-500/20"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

export default ContactSection;
