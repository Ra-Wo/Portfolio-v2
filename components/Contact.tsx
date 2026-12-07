"use client";

import { useState, useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { useTheme } from "next-themes";
import { Send, CheckCircle, AlertCircle, Shield } from "lucide-react";
import { contactDetails, socialLinks } from "@/lib/data";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormStatus {
  type: "idle" | "loading" | "success" | "error" | "captcha";
  message: string;
}

export default function Contact() {
  const { resolvedTheme } = useTheme();

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState<FormStatus>({
    type: "idle",
    message: "",
  });

  const [showCaptcha, setShowCaptcha] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!showCaptcha) {
      setShowCaptcha(true);
      setFormStatus({
        type: "captcha",
        message: "Please verify that you're not a robot to send your message.",
      });
      return;
    }

    if (!captchaToken) {
      setFormStatus({
        type: "error",
        message: "Please complete the reCAPTCHA verification.",
      });
      return;
    }

    setFormStatus({ type: "loading", message: "Sending message..." });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          captchaToken,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });

        setShowCaptcha(false);
        setCaptchaToken(null);
        if (recaptchaRef.current) {
          recaptchaRef.current.reset();
        }

        setFormStatus({
          type: "success",
          message:
            result.message ||
            "Message sent successfully! I'll get back to you soon.",
        });

        setTimeout(() => {
          setFormStatus({ type: "idle", message: "" });
        }, 8000);
      } else {
        setFormStatus({
          type: "error",
          message: result.error || "Failed to send message. Please try again.",
        });

        setShowCaptcha(false);
        setCaptchaToken(null);
        if (recaptchaRef.current) {
          recaptchaRef.current.reset();
        }
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setFormStatus({
        type: "error",
        message:
          "Failed to send message. Please check your connection and try again.",
      });

      setShowCaptcha(false);
      setCaptchaToken(null);
      if (recaptchaRef.current) {
        recaptchaRef.current.reset();
      }
    }
  };

  const handleCaptchaChange = (token: string | null) => {
    setCaptchaToken(token);
    if (token) {
      setFormStatus({
        type: "idle",
        message: "",
      });
    }
  };

  const isFormValid =
    formData.name && formData.email && formData.subject && formData.message;

  const inputClasses =
    "w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-foreground transition-colors duration-150";

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 border-t border-border bg-background"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="p-8 sm:p-12 lg:p-14 rounded-3xl border border-border bg-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Left Column — Editorial Intro & Contact Info */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                04 / Contact
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl tracking-[-0.02em] text-foreground leading-[1.08]">
                Let&apos;s work{" "}
                <span className="italic text-accent-brand">together.</span>
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed font-light">
                I&apos;m always open to discussing new opportunities, freelance
                projects, or interesting engineering problems.
              </p>
            </div>

            {/* Direct Contact Details */}
            <div className="divide-y divide-border border-t border-b border-border">
              {contactDetails.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3.5">
                    <item.icon className="w-4 h-4 text-muted-foreground group-hover:text-accent-brand transition-colors duration-150" />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        {item.label}
                      </p>
                      <p className="text-sm font-medium text-foreground group-hover:text-accent-brand transition-colors duration-150">
                        {item.value}
                      </p>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Elsewhere
              </p>
              <div className="flex items-center gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-border bg-card text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors duration-150"
                    title={`${social.label} - ${social.username}`}
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column — Clean Editorial Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl border border-border bg-background">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="name"
                      className="block font-mono text-xs uppercase tracking-wider text-muted-foreground"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your name"
                      className={inputClasses}
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="block font-mono text-xs uppercase tracking-wider text-muted-foreground"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="you@example.com"
                      className={inputClasses}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="subject"
                    className="block font-mono text-xs uppercase tracking-wider text-muted-foreground"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="What's this about?"
                    className={inputClasses}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="block font-mono text-xs uppercase tracking-wider text-muted-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell me about your project..."
                    rows={5}
                    className={`${inputClasses} resize-none`}
                    required
                  />
                </div>

                {/* Form Status Message */}
                {formStatus.type !== "idle" && (
                  <div
                    className={`flex items-center gap-2.5 p-3.5 rounded-lg border text-sm ${
                      formStatus.type === "success"
                        ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25"
                        : formStatus.type === "error"
                          ? "bg-destructive/10 text-destructive border-destructive/25"
                          : "bg-muted text-foreground border-border"
                    }`}
                  >
                    {formStatus.type === "success" && (
                      <CheckCircle className="w-4 h-4 flex-shrink-0" />
                    )}
                    {formStatus.type === "error" && (
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    )}
                    {formStatus.type === "captcha" && (
                      <Shield className="w-4 h-4 flex-shrink-0" />
                    )}
                    {formStatus.type === "loading" && (
                      <div className="w-4 h-4 border-2 border-foreground border-t-transparent rounded-full animate-spin flex-shrink-0" />
                    )}
                    <span>{formStatus.message}</span>
                  </div>
                )}

                {/* reCAPTCHA */}
                {showCaptcha && (
                  <div className="flex justify-center py-2">
                    <ReCAPTCHA
                      ref={recaptchaRef}
                      sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ""}
                      onChange={handleCaptchaChange}
                      theme={resolvedTheme === "dark" ? "dark" : "light"}
                    />
                  </div>
                )}

                <button
                  id="contact-submit-btn"
                  type="submit"
                  disabled={!isFormValid || formStatus.type === "loading"}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity duration-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  {formStatus.type === "loading" ? (
                    <>
                      <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>
                        {showCaptcha ? "Verify & Send Message" : "Send Message"}
                      </span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
