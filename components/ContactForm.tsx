"use client";

import { useState } from "react";
import { site } from "@/lib/content";

/** No backend needed: the enquiry opens WhatsApp with the message pre-filled. */
export default function ContactForm() {
  const [f, setF] = useState({ name: "", service: "Restaurant consultation", date: "", message: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      `Hi Chef Jasirah, I'm ${f.name}.`,
      `Enquiry: ${f.service}`,
      f.date && `Date: ${f.date}`,
      f.message,
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/${site.phoneIntl}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <form className="form" onSubmit={submit}>
      <label>Your name<input required value={f.name} onChange={set("name")} autoComplete="name" /></label>
      <label>
        I&apos;m interested in
        <select value={f.service} onChange={set("service")}>
          <option>Restaurant consultation</option>
          <option>Catering an event</option>
          <option>Private dining at home</option>
          <option>Something else</option>
        </select>
      </label>
      <label>Event date (optional)<input type="date" value={f.date} onChange={set("date")} /></label>
      <label>Tell us a little more<textarea value={f.message} onChange={set("message")} /></label>
      <button className="btn" type="submit">Send on WhatsApp <span>↗</span></button>
    </form>
  );
}
