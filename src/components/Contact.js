// src/components/Contact.js
import React from 'react';

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Get In Touch</h2>
      <p>I'm open to freelance projects, internships, or just a friendly chat!</p>

      {/* Simple Form (works with Formspree) */}
      <form
        action="https://formspree.io/f/mkogdkqa" // ← We’ll get this in Step 4!
        method="POST"
        className="contact-form"
      >
        <input type="text" name="name" placeholder="Your Name" required />
        <input type="email" name="email" placeholder="Your Email" required />
        <textarea name="message" placeholder="Your Message" required></textarea>
        <button type="submit">Send Message</button>
      </form>

      {/* Or just show email if you prefer */}
      <p className="email-link">
        Or email me directly: <strong>you@example.com</strong>
      </p>
    </section>
  );
}

export default Contact;