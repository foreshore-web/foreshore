import EnquiryForm from "./EnquiryForm";
import { getContact, getPackages, getServices, getSite, getSiteUrl } from "@/lib/content";

/*
 * The enquiry form, kept short: only name and email are required. Used on the
 * home page and in the pop-up on other pages, so `id` keeps their labels apart.
 * Sends through Web3Forms (web3forms.com) once an access key is set in content/contact.json.
 */
export default function ContactForm({ id }: { id: string }) {
  const contact = getContact();
  const site = getSite();
  const packages = getPackages();
  const services = getServices().groups.flatMap((g) => g.items);
  const key = contact.formAccessKey.trim();

  return (
    <EnquiryForm
      action={key ? "https://api.web3forms.com/submit" : undefined}
      buttonText={contact.buttonText}
      sendingText={contact.sendingText}
      errorText={contact.errorText}
    >
      <input type="hidden" name="access_key" value={key} />
      <input type="hidden" name="subject" value={contact.emailSubject} />
      <input type="hidden" name="from_name" value={site.studioName} />
      <input type="hidden" name="redirect" value={new URL("/thank-you", getSiteUrl()).href} />

      <div className="field-row">
        <label className="field" htmlFor={`${id}-name`}>
          <span>
            {contact.nameLabel}&nbsp;<span aria-hidden="true">*</span>
          </span>
          <input id={`${id}-name`} autoComplete="name" required name="name" />
        </label>
        <label className="field" htmlFor={`${id}-email`}>
          <span>
            {contact.emailLabel}&nbsp;<span aria-hidden="true">*</span>
          </span>
          <input id={`${id}-email`} type="email" autoComplete="email" required name="email" />
        </label>
      </div>

      <label className="field" htmlFor={`${id}-package`}>
        <span>{contact.packageQuestion}</span>
        <select id={`${id}-package`} name="package" defaultValue="">
          <option value="">{contact.packagePlaceholder}</option>
          <optgroup label={contact.packagesLabel}>
            {packages.map((p) => (
              <option key={p.name} value={p.name}>
                {p.name}
              </option>
            ))}
          </optgroup>
          {services.length > 0 && (
            <optgroup label={contact.servicesLabel}>
              {services.map((s) => (
                <option key={s.name} value={s.name}>
                  {s.name}
                </option>
              ))}
            </optgroup>
          )}
          <option value={contact.notSureOption}>{contact.notSureOption}</option>
        </select>
      </label>

      <label className="field" htmlFor={`${id}-goal`}>
        <span>{contact.goalQuestion}</span>
        <textarea id={`${id}-goal`} name="goal" rows={3} maxLength={2000} placeholder={contact.goalPlaceholder} />
      </label>

      <details className="optional">
        <summary>{contact.optionalButton}</summary>
        <div className="field-row">
          <label className="field" htmlFor={`${id}-phone`}>
            <span>{contact.phoneLabel}</span>
            <input id={`${id}-phone`} type="tel" autoComplete="tel" name="phone" />
          </label>
          <label className="field" htmlFor={`${id}-business`}>
            <span>{contact.businessLabel}</span>
            <input id={`${id}-business`} autoComplete="organization" name="business" />
          </label>
        </div>
      </details>

      {/* Spam trap: hidden from people, bots tick it. */}
      <label className="hp" aria-hidden="true">
        Leave this empty <input type="checkbox" tabIndex={-1} name="botcheck" />
      </label>

      <p className="form-privacy muted">
        {contact.privacyText} <a href="/privacy">{contact.privacyLinkText}</a>
      </p>
    </EnquiryForm>
  );
}
