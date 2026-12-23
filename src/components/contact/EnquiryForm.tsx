"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/data/site";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  weddingDate: string;
  destination: string;
  guestCount: string;
  celebrationType: string;
  budgetRange: string;
  story: string;
}

const initialState: FormState = {
  fullName: "",
  email: "",
  phone: "",
  weddingDate: "",
  destination: "",
  guestCount: "",
  celebrationType: "Complete Wedding Celebration",
  budgetRange: "",
  story: "",
};

export function EnquiryForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );

  const validateStepOne = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim()) {
      nextErrors.phone = "Please enter your phone or WhatsApp number.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStepOne()) {
      setStep(2);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.story.trim()) {
      setErrors({ story: "Please share a few words about your celebration." });
      return;
    }

    const lines = [
      "Hello Love April Weddings,",
      "",
      `Name: ${form.fullName}`,
      `Email: ${form.email}`,
      `Phone / WhatsApp: ${form.phone}`,
      form.weddingDate ? `Proposed Date: ${form.weddingDate}` : null,
      form.destination ? `Preferred Destination: ${form.destination}` : null,
      form.guestCount ? `Estimated Guest Count: ${form.guestCount}` : null,
      `Type of Celebration: ${form.celebrationType}`,
      form.budgetRange ? `Estimated Budget Range: ${form.budgetRange}` : null,
      "",
      "About Our Celebration:",
      form.story,
    ].filter((line): line is string => line !== null);

    const whatsappUrl = `${siteConfig.contact.whatsappHref}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const inputClass =
    "mt-1.5 w-full border-b border-ink/25 bg-transparent py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-oxblood focus:outline-none";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="flex items-center justify-between border-b border-ink/15 pb-4">
        <span className="font-serif text-xl text-ink">
          {step === 1 ? "I. Your Details" : "II. Your Celebration"}
        </span>
        <span className="nav-label text-[10px] text-ink/55">
          Step 0{step} / 02
        </span>
      </div>

      {step === 1 ? (
        <div className="space-y-5">
          <div>
            <label htmlFor="fullName" className="nav-label block text-ink/70">
              Full Name *
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              placeholder="Your full name"
              className={inputClass}
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-oxblood">{errors.fullName}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="email" className="nav-label block text-ink/70">
                Email Address *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className={inputClass}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-oxblood">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="phone" className="nav-label block text-ink/70">
                Phone / WhatsApp *
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98XXXXXXXX"
                className={inputClass}
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-oxblood">{errors.phone}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="weddingDate"
                className="nav-label block text-ink/70"
              >
                Proposed Date
              </label>
              <input
                id="weddingDate"
                name="weddingDate"
                type="text"
                value={form.weddingDate}
                onChange={(e) =>
                  setForm({ ...form, weddingDate: e.target.value })
                }
                placeholder="e.g. November 2027"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="destination"
                className="nav-label block text-ink/70"
              >
                Preferred Destination
              </label>
              <input
                id="destination"
                name="destination"
                type="text"
                value={form.destination}
                onChange={(e) =>
                  setForm({ ...form, destination: e.target.value })
                }
                placeholder="e.g. Udaipur, Goa, Bengaluru"
                className={inputClass}
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleNext}
              className="nav-label border border-ink bg-ink px-8 py-3.5 text-porcelain transition-colors hover:border-oxblood hover:bg-oxblood"
            >
              Continue
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="celebrationType"
                className="nav-label block text-ink/70"
              >
                Type of Celebration
              </label>
              <select
                id="celebrationType"
                name="celebrationType"
                value={form.celebrationType}
                onChange={(e) =>
                  setForm({ ...form, celebrationType: e.target.value })
                }
                className={inputClass}
              >
                <option value="Complete Wedding Celebration">
                  Complete Wedding Celebration
                </option>
                <option value="Individual Wedding Function">
                  Individual Wedding Function
                </option>
                <option value="Destination Wedding">Destination Wedding</option>
                <option value="Intimate Gathering">Intimate Gathering</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="guestCount"
                className="nav-label block text-ink/70"
              >
                Estimated Guests
              </label>
              <input
                id="guestCount"
                name="guestCount"
                type="text"
                value={form.guestCount}
                onChange={(e) =>
                  setForm({ ...form, guestCount: e.target.value })
                }
                placeholder="e.g. 150 guests"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="budgetRange" className="nav-label block text-ink/70">
              Estimated Budget (Optional)
            </label>
            <input
              id="budgetRange"
              name="budgetRange"
              type="text"
              value={form.budgetRange}
              onChange={(e) =>
                setForm({ ...form, budgetRange: e.target.value })
              }
              placeholder="Planning starts at ₹5 lakh"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="story" className="nav-label block text-ink/70">
              Tell Us About Your Dream Wedding *
            </label>
            <textarea
              id="story"
              name="story"
              rows={3}
              required
              value={form.story}
              onChange={(e) => setForm({ ...form, story: e.target.value })}
              placeholder="Share your vision, traditions, and what matters most..."
              className={inputClass}
            />
            {errors.story && (
              <p className="mt-1 text-xs text-oxblood">{errors.story}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="nav-label border border-ink/30 px-6 py-3.5 text-ink transition-colors hover:border-ink"
            >
              Back
            </button>
            <button
              type="submit"
              className="nav-label border border-oxblood bg-oxblood px-8 py-3.5 text-porcelain transition-colors hover:bg-ink hover:border-ink"
            >
              Send via WhatsApp
            </button>
          </div>
          <p className="text-xs text-ink/60">
            Opens directly in WhatsApp with your details pre-filled for{" "}
            {siteConfig.contact.phone}.
          </p>
        </div>
      )}
    </form>
  );
}
