import BookingPrompt from "./BookingPrompt";
import ContactForm from "./ContactForm";
import { getContact } from "@/lib/content";

/*
 * The enquiry form as a pop-up on pages other than home. ContactButton opens it
 * and fills in what the visitor clicked. The close button works without JavaScript.
 */
export default function ContactDialog() {
  const contact = getContact();
  return (
    <dialog
      id="contact-dialog"
      className="contact-dialog"
      aria-labelledby="contact-dialog-heading"
      data-prefill={contact.prefillMessage}
    >
      <div className="contact-dialog-head">
        <div>
          <h2 id="contact-dialog-heading">{contact.dialogHeading}</h2>
          <p className="muted">{contact.dialogIntro}</p>
          <BookingPrompt className="muted" />
        </div>
        <form method="dialog">
          <button className="contact-dialog-close" aria-label={contact.closeLabel}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </form>
      </div>
      <ContactForm id="dlg" />
    </dialog>
  );
}
