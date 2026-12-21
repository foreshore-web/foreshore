import Link from "next/link";
import BrandMark from "./BrandMark";
import SignupForm from "./SignupForm";
import SocialIcon from "./SocialIcon";
import { getContact, getFooter, getSite } from "@/lib/content";

/* Worked out when the site is built, so it updates on every new deploy. */
async function copyrightYear() {
  return new Date().getFullYear();
}

/* Lets people type "instagram.com/name" without the https:// part. */
const withHttps = (link: string) => (/^https?:\/\//i.test(link) ? link : `https://${link}`);

/* Link columns and an email sign-up, then a bottom row with the copyright and social icons. */
export default async function Footer() {
  const site = getSite();
  const footer = getFooter();
  const key = getContact().formAccessKey.trim();
  /* Only entries with a link are shown; an empty list hides the icon row. */
  const socials = footer.socials
    .filter((s) => s.link?.trim())
    .map((s) => ({ ...s, link: withHttps(s.link.trim()) }));
  const place = [site.city, site.provinceShort].filter(Boolean).join(", ");
  const year = await copyrightYear();

  return (
    <footer className="footer pad">
      <div className="footer-top">
        <nav className="footer-columns" aria-label="Footer">
          {footer.columns.map((c) => (
            <div key={c.heading}>
              <h2 className="footer-heading">{c.heading}</h2>
              <ul className="footer-list">
                {c.links.map((l) => (
                  <li key={l.link}>
                    <Link href={l.link}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {footer.contactHeading && (
            <div>
              <h2 className="footer-heading">{footer.contactHeading}</h2>
              <ul className="footer-list">
                {site.email && (
                  <li>
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </li>
                )}
                {site.phone && (
                  <li>
                    <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}>{site.phone}</a>
                  </li>
                )}
                {place && <li>{[place, site.country].filter(Boolean).join(", ")}</li>}
              </ul>
            </div>
          )}
        </nav>

        {footer.signupHeading && key && (
          <div className="footer-signup">
            <h2 className="footer-heading">{footer.signupHeading}</h2>
            {footer.signupText && <p>{footer.signupText}</p>}
            <SignupForm
              accessKey={key}
              subject={footer.signupSubject}
              fromName={site.studioName}
              label={footer.signupLabel}
              button={footer.signupButton}
              sending={footer.signupSending}
              done={footer.signupDone}
              error={footer.signupError}
            />
          </div>
        )}
      </div>

      <div className="footer-bottom">
        <div className="footer-brand">
          <BrandMark size={22} />
          <span>
            © {year} {site.studioName}
          </span>
        </div>
        <div className="footer-end">
          {socials.length > 0 && (
            <ul className="footer-socials" aria-label="Social media">
              {socials.map((s) => (
                <li key={s.link}>
                  <a
                    href={s.link}
                    rel="me noopener noreferrer"
                    target="_blank"
                    aria-label={`${site.studioName} on ${s.platform} (opens in a new tab)`}
                    title={s.platform}
                  >
                    <SocialIcon platform={s.platform} />
                  </a>
                </li>
              ))}
            </ul>
          )}
          <a className="footer-top-link" href="#top">
            {footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
