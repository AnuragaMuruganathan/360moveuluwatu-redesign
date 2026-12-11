"use client";
import { useState } from "react";
import { wa } from "@/lib/data";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const msg = `Hi 360 MOVE, I'm ${d.get("name")} (${d.get("email")}).\n${d.get("subject") ? `${d.get("subject")}\n` : ""}${d.get("message")}`;
    window.open(wa(msg), "_blank", "noopener,noreferrer");
    setSent(true);
  };
  return (
    <form className="form" onSubmit={onSubmit}>
      <label>
        <span>Full name</span>
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        <span>Email</span>
        <input name="email" type="email" autoComplete="email" spellCheck={false} required />
      </label>
      <label className="full subject">
        <span>Subject</span>
        <input name="subject" autoComplete="off" />
      </label>
      <label className="full grow">
        <span>Message</span>
        <textarea name="message" autoComplete="off" required />
      </label>
      <div className="full form-foot">
        <button type="submit" className="btn btn-sand">Send on WhatsApp</button>
        <p aria-live="polite">{sent ? "Opening WhatsApp…" : "We reply quickly during opening hours."}</p>
      </div>
    </form>
  );
}
