"use client";

import { ArrowUpRight, CheckCircle2, ChevronDown, MessageCircle } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { BrandSpinner } from "@/components/ui/BrandSpinner";
import { founders, services } from "@/data/data";

export function ContactForm() {
  const [whatsappLink, setWhatsappLink] = useState<string | null>(null);
  const [emailStatus, setEmailStatus] = useState<"sent" | "failed" | null>(null);
  const [sending, setSending] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);

  const [requirementError, setRequirementError] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [selectedServiceCount, setSelectedServiceCount] = useState(0);

  useEffect(() => {
    if (!noticeOpen || emailStatus !== "sent") return;
    const timer = window.setTimeout(() => setNoticeOpen(false), 10_000);
    return () => window.clearTimeout(timer);
  }, [noticeOpen, emailStatus]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const value = (name: string) => String(formData.get(name) ?? "").trim();
    const business = value("business");
    const phone = value("phone");
    const email = value("email");
    const budget = value("budget");
    const selectedServices = formData
      .getAll("services")
      .map((service) => String(service).trim())
      .filter(Boolean);
    const description = value("description");
    if (!selectedServices.length && description.length < 30) {
      setRequirementError(true);
      return;
    }
    setRequirementError(false);
    const message = [
      "New product inquiry via the Build IT website",
      `Name: ${value("name")}`,
      ...(business ? [`Business: ${business}`] : []),
      ...(email ? [`Email: ${email}`] : []),
      `Phone: ${phone}`,
      ...(budget ? [`Estimated budget: ${budget}`] : []),
      ...(selectedServices.length
        ? [`Services: ${selectedServices.join(", ")}`]
        : []),
      ...(description ? ["", "Product description:", description] : []),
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
      onChange={() => { setWhatsappLink(null); setNoticeOpen(false); setEmailStatus(null); setRequirementError(false); }}
    >
      <span className="form-kicker">PRODUCT ENQUIRY</span>
      <div className="field-row">
        <label>
          Name
          <input name="name" required minLength={2} autoComplete="name" />
        </label>
        <label>
          Business name <span className="field-optional" aria-hidden="true">Optional</span>
          <input aria-label="Business name" name="business" autoComplete="organization" />
        </label>
      </div>
      <div className="field-row">
        <label>
          Email <span className="field-optional" aria-hidden="true">Optional</span>
          <input aria-label="Email" type="email" name="email" autoComplete="email" />
        </label>
        <label>
          Mobile number
          <input
            type="tel"
            name="phone"
            required
            autoComplete="tel"
            pattern="[+0-9 ()-]{7,20}"
          />
        </label>
      </div>
      <label>
        Estimated budget <span className="field-optional" aria-hidden="true">Optional</span>
        <input aria-label="Estimated budget" name="budget" maxLength={120} placeholder="For example, a range or an approximate amount" />
      </label>
      <fieldset
        className="service-selection"
        onChange={(event) => setSelectedServiceCount(event.currentTarget.querySelectorAll('input:checked').length)}
      >
        <legend>Services</legend>
        <p>Choose at least one service, or describe your product below in at least 30 characters.</p>
        <button
          type="button"
          className="service-picker"
          aria-controls="contact-service-options"
          aria-expanded={servicesOpen}
          onClick={() => setServicesOpen((open) => !open)}
        >
          {selectedServiceCount ? `${selectedServiceCount} selected` : "Select services"}
          <ChevronDown size={16} aria-hidden="true" />
        </button>
        <div className="service-options" id="contact-service-options">
          {services.map((s) => (
            <label key={s.slug}>
              <input type="checkbox" name="services" value={s.title} />
              <span>{s.title}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        Product description
        <textarea
          aria-label="Product description"
          name="description"
          aria-invalid={requirementError || undefined}
          aria-describedby={requirementError ? "requirement-error" : undefined}
          maxLength={5000}
          rows={3}
          placeholder="What are you building, who is it for, and what needs to change?"
        />
      </label>
      {requirementError && <p id="requirement-error" className="requirement-error" role="alert">Choose at least one service or enter a product description of at least 30 characters.</p>}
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
