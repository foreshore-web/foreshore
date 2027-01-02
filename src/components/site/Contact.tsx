import BookingPrompt from "./BookingPrompt";
import ContactForm from "./ContactForm";
import { getContact, getSite } from "@/lib/content";

/* The contact section at the bottom of the home page. */
export default function Contact() {
  const contact = getContact();
  const site = getSite();

  return (
    <section id="contact" className="cta pad" aria-labelledby="contact-heading">
      <div className="cta-copy">
        <h2 id="contact-heading">{contact.heading}</h2>
        <p>{contact.intro}</p>
        <BookingPrompt className="cta-note" />
        {site.email && (
          <p className="cta-note">
            {contact.emailPrompt} <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        )}
      </div>

      <div>
        <ContactForm id="enq" />
      </div>
    </section>
  );
}
