"use client";

import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { ServicePicker } from "@/components/ServicePicker";
import { BrandSpinner } from "@/components/ui/BrandSpinner";
import { founders, services } from "@/data/data";

const notSure = "Not sure yet";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+0-9 ()-]{7,20}$/;

type CheckedField = "service" | "email" | "phone" | "description";

export function ContactForm() {
  const [whatsappLink, setWhatsappLink] = useState<string | null>(null);
  const [emailStatus, setEmailStatus] = useState<"sent" | "failed" | null>(null);
  const [sending, setSending] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);

  const [error, setError] = useState<{ field: CheckedField; text: string } | null>(null);
  const invalid = (field: CheckedField) =>
    error?.field === field ? { "aria-invalid": true, "aria-describedby": `${field}-error` } : {};
  const errorText = (field: CheckedField) =>
    error?.field === field && <p id={`${field}-error`} className="field-error" role="alert">{error.text}</p>;

  useEffect(() => {
    if (!noticeOpen || emailStatus !== "sent") return;
    const timer = window.setTimeout(() => setNoticeOpen(false), 10_000);
    return () => window.clearTimeout(timer);
  }, [noticeOpen, emailStatus]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const value = (name: string) => String(formData.get(name) ?? "").trim();
    const fail = (field: CheckedField, text: string) => {
      setError({ field, text });
      (form.elements.namedItem(field) as HTMLElement).focus();
    };
    const picked = formData.getAll("services").map(String);
    if (!picked.length) return fail("service", "Choose at least one. “Not sure yet” is fine too.");
    const email = value("email");
    const phone = value("phone");
    if (!email && !phone) return fail("email", "Add your email or your phone number, so we can reply.");
    if (email && !emailPattern.test(email)) return fail("email", "Enter an email like name@example.com.");
    if (phone && !phonePattern.test(phone)) return fail("phone", "Enter a phone number with 7 to 20 digits.");
    const business = value("business");
    const budget = value("budget");
    const selectedServices = picked.filter((service) => service !== notSure);
    const description = value("description");
    if (!selectedServices.length && description.length < 30) return fail("description", "Tell us a little more, in at least 30 characters, so we can point you to the right service.");
    setError(null);
    const message = [
      "New product inquiry via the Build IT website",
      `Name: ${value("name")}`,
      ...(business ? [`Business: ${business}`] : []),
      ...(email ? [`Email: ${email}`] : []),
      ...(phone ? [`Phone: ${phone}`] : []),
      ...(budget ? [`Estimated budget: ${budget}`] : []),
      ...(selectedServices.length
        ? [`Services: ${selectedServices.join(", ")}`]
        : []),
      ...(description ? ["", "Message:", description] : []),
    ].join("\n");

    const dhruv = founders.find((founder) => founder.id === "dhruv");
    if (!dhruv) return;
    const link = `https://wa.me/${dhruv.whatsapp}?${new URLSearchParams({ text: message })}`;
    setSending(true);
    setEmailStatus(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: value("name"), phone, business, email, budget, services: selectedServices, description }),
      });
      setEmailStatus(response.ok ? "sent" : "failed");
    } catch {
      setEmailStatus("failed");
    } finally {
      setWhatsappLink(link);
      setNoticeOpen(true);
      setSending(false);
    }
  }

  return (
    <form
      className="contact-form"
      onSubmit={submit}
      onChange={() => { setWhatsappLink(null); setNoticeOpen(false); setEmailStatus(null); setError(null); }}
    >
      <label>
        Name
        <input name="name" required minLength={2} maxLength={80} autoComplete="name" />
      </label>
      <ServicePicker options={services.map((service) => service.title)} none={notSure} invalid={invalid("service")}>{errorText("service")}</ServicePicker>
      <fieldset className="form-reply">
        <legend className="sr-only">How should we reply? Fill in at least one.</legend>
        <div>
          <label>
            Email
            <input name="email" inputMode="email" autoCapitalize="none" maxLength={160} autoComplete="email" {...invalid("email")} />
          </label>
          {errorText("email")}
        </div>
        <div>
          <label>
            Phone
            <input name="phone" type="tel" maxLength={20} autoComplete="tel" {...invalid("phone")} />
          </label>
          {errorText("phone")}
        </div>
      </fieldset>
      <label>
        Message
        <textarea
          name="description"
          {...invalid("description")}
          maxLength={5000}
          rows={3}
          placeholder="What are you building, who is it for, and what needs to change?"
        />
      </label>
      {errorText("description")}
      <details className="form-details">
        <summary>Add details (optional)</summary>
        <label>
          Business name
          <input name="business" maxLength={120} autoComplete="organization" />
        </label>
        <label>
          Estimated budget
          <input name="budget" maxLength={120} placeholder="A range or an approximate amount" />
        </label>
      </details>
      <button
        className="submit-button"
        type="submit"
        disabled={sending}
        aria-busy={sending}
      >
        {sending ? "Sending enquiry…" : "Send enquiry"}
        {sending ? <BrandSpinner size="inline" /> : <ArrowUpRight size={18} aria-hidden="true" />}
      </button>
      {noticeOpen && (
        <div className={`whatsapp-result ${emailStatus === "sent" ? "is-success" : "is-error"}`}>
          {emailStatus === "sent" && <span className="result-progress" aria-hidden="true" />}
          <button type="button" className="result-close" aria-label="Close notification" onClick={() => setNoticeOpen(false)}>×</button>
          <p className="form-status" role="status">
            <CheckCircle2 size={18} aria-hidden="true" />
            {emailStatus === "sent" ? "Thank you! Your enquiry was emailed. We’ll contact you as soon as possible. You can also share it on WhatsApp." : "We couldn’t send your enquiry by email. Please open WhatsApp and press Send so we can get back to you."}
          </p>
        </div>
      )}
      {whatsappLink && <div className="whatsapp-actions"><a href={whatsappLink} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} aria-hidden="true" /><span>Continue to WhatsApp</span></a></div>}
    </form>
  );
}
