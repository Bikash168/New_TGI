"use client";

import { useEffect, useState, type FormEvent } from "react";
import { formProgrammes, formStates, site } from "@/lib/content";

const TRACKING_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"] as const;

export default function EnquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [tracking, setTracking] = useState<Record<string, string>>({});

  // Capture campaign parameters from the landing URL so each lead records where it came from.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t: Record<string, string> = {};
    TRACKING_KEYS.forEach((k) => { const v = params.get(k); if (v) t[k] = v.slice(0, 200); });
    t.landing_page = window.location.href.slice(0, 500);
    if (document.referrer) t.referrer = document.referrer.slice(0, 500);
    setTracking(t);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    if (!/^[6-9]\d{9}$/.test(String(data.mobile).replace(/\D/g, "").slice(-10))) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, ...tracking }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please call us.");
    }
  }

  if (status === "sent") {
    return (
      <div className="form" role="status">
        <h2>Thank you!</h2>
        <p className="form__note">Our admission counsellor will call you shortly. For anything urgent call {site.phoneDisplay}.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      <h2>Apply for {site.admissionYear}</h2>
      <p className="form__note">Get a call back from our admission counsellor.</p>
      <label className="field">Full name<input required name="name" autoComplete="name" placeholder="Student's name" maxLength={100} /></label>
      <label className="field">Mobile number<input required type="tel" name="mobile" autoComplete="tel" inputMode="numeric" placeholder="10-digit mobile" maxLength={14} /></label>
      <label className="field">Email<input required type="email" name="email" autoComplete="email" placeholder="you@example.com" maxLength={120} /></label>
      <div className="field-row">
        <label className="field">State
          <select name="state" defaultValue="Odisha">{formStates.map((s) => <option key={s}>{s}</option>)}</select>
        </label>
        <label className="field">City<input name="city" autoComplete="address-level2" placeholder="City" maxLength={60} /></label>
      </div>
      <label className="field">Programme of interest
        <select required name="programme" defaultValue="">
          <option value="" disabled>Select a programme</option>
          {formProgrammes.map((p) => <option key={p}>{p}</option>)}
        </select>
      </label>
      {/* Honeypot: real people never see or fill this field. */}
      <label className="sr-only" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <label className="consent"><input required type="checkbox" name="consent" value="yes" />I agree to be contacted by Trident by call, SMS, email and WhatsApp about admissions.</label>
      {error && <p className="form__error" role="alert">{error}</p>}
      <button type="submit" className="btn btn--amber" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Submit enquiry"}
      </button>
    </form>
  );
}
