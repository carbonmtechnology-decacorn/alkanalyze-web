"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

const topics = [
  "FuelMax",
  "NovaNaph",
  "Marine fuel",
  "Specialty chemicals",
  "SAF",
  "Waste supply",
  "Investment",
  "Something else",
];

const TO = "shashwatsharma@carbonmfuel.com";

type Status = { kind: "idle" | "sending" | "ok" | "err"; text?: string };

export default function ContactForm() {
  const params = useSearchParams();
  const requested = params.get("topic") ?? "";
  const initial = topics.find((t) => t.toLowerCase() === requested.toLowerCase()) ?? topics[0];
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    if (data.website) return; // honeypot
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        form.reset();
        setStatus({ kind: "ok", text: "Thank you. We have your message and will reply within two working days." });
        return;
      }
      throw new Error("not-sent");
    } catch {
      // The server could not send, so hand the message to the visitor's email app.
      const subject = encodeURIComponent(`${data.topic}: enquiry from ${data.name}`);
      const body = encodeURIComponent(
        `${data.message}\n\nName: ${data.name}\nCompany: ${data.company || "-"}\nEmail: ${data.email}`,
      );
      window.location.href = `mailto:${TO}?subject=${subject}&body=${body}`;
      setStatus({
        kind: "err",
        text: `We could not send this from the site. Your email app should open with the message ready. If it does not, write to ${TO}.`,
      });
    }
  }

  return (
    <form className="cm-form" onSubmit={onSubmit} aria-describedby="form-status">
      <div className="cm-form-row">
        <label>
          Name
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Email
          <input name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      <div className="cm-form-row">
        <label>
          Company
          <input name="company" autoComplete="organization" />
        </label>
        <label>
          What is this about?
          <select name="topic" defaultValue={initial}>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Message
        <textarea name="message" required placeholder="Tell us about your waste stream, specification or volume." />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
      <button type="submit" className="cm-btn" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending" : "Send message"}
      </button>
      <p id="form-status" className="cm-form-status" data-kind={status.kind} role="status" hidden={!status.text}>
        {status.text}
      </p>
    </form>
  );
}
