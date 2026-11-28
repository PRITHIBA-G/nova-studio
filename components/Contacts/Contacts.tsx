
"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section className="section contact" id="contact">
      <div className="contact-layout">

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" type="text" placeholder="Enter your name" required />

          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" placeholder="Enter your email" required />

          <label htmlFor="message">Your message</label>
          <textarea id="message" name="message" placeholder="Tell us about your project..." rows={4} required />

          <button type="submit">
            Send Message <ArrowUpRight size={18} />
          </button>

          {sent && (
            <p className="success-message" role="status">
              Thank you! Your message has been submitted in this demo.
            </p>
          )}
        </form>

        <div className="contact-info">
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

          <h2>
            Let's create <span>something</span> great.
          </h2>

          <p>
            Have an idea? Tell us about it.
            We'd love to hear from you.
          </p>

          <div className="contact-note">
            <span className="contact-note-dot" />
            OPEN FOR CREATIVE PROJECTS
          </div>
        </div>

      </div>
    </section>
  );
}
