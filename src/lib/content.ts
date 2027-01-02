/*
 * Reads the editable content in /content. Every word and image on the site
 * comes from those JSON files (edited by hand or through Pages CMS), so this
 * file should rarely need to change.
 */
import fs from "node:fs";
import path from "node:path";
import { discountEnded, type Project, type Section } from "./format";

export { img, paragraphs, projectHref } from "./format";
export type { Project, Section } from "./format";

const CONTENT_DIR = path.join(process.cwd(), "content");

/*
 * Pages CMS writes an empty file when every item in a list is deleted, and
 * drops keys whose value is blank. So a missing file, an empty file, or a
 * missing key all mean "nothing set here" rather than an error. Each getter
 * below fills in its own defaults, so a component never receives undefined
 * where it expects a list.
 */
function read<T>(file: string): Partial<T> {
  return fillNames(readRaw<T>(file));
}

/*
 * Anywhere in the content, {business} and {owner} turn into the names set in
 * site.json, so a new business name only has to be typed once.
 */
function fillNames<T>(value: T): T {
  const { studioName = "", ownerName = "" } = readRaw<Site>("site.json");
  const fill = (v: unknown): unknown => {
    if (typeof v === "string") return v.replaceAll("{business}", studioName).replaceAll("{owner}", ownerName);
    if (Array.isArray(v)) return v.map(fill);
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fill(x)]));
    return v;
  };
  return fill(value) as T;
}

function readRaw<T>(file: string): Partial<T> {
  let raw: string;
  try {
    raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
  } catch {
    return {};
  }
  if (!raw.trim()) return {};
  try {
    return (JSON.parse(raw) ?? {}) as Partial<T>;
  } catch (err) {
    throw new Error(`content/${file} is not valid JSON: ${(err as Error).message}`);
  }
}

/** Keeps a list usable even when the CMS leaves the key out entirely. */
const list = <T>(v: T[] | undefined): T[] => (Array.isArray(v) ? v : []);

/*
 * Lays the saved content over a complete set of defaults, so every field the
 * site reads always exists. Keys the CMS dropped (or saved as blank) fall back
 * to the default instead of arriving as undefined.
 */
function withDefaults<T extends object>(defaults: T, saved: Partial<T>): T {
  const out = { ...defaults };
  for (const [k, v] of Object.entries(saved)) {
    if (v !== undefined && v !== null) out[k as keyof T] = v as T[keyof T];
  }
  return out;
}

export type Link = { label: string; link: string };

export type Site = {
  studioName: string;
  ownerName: string;
  city: string;
  province: string;
  provinceShort: string;
  country: string;
  /** The live web address, used for the sitemap and shared links. */
  siteUrl: string;
  email?: string;
  phone?: string;
  mainButton: string;
  navLinks: Link[];
  seo: { title: string; description: string; shareImage: string };
};

export type SocialPlatform =
  | "Instagram" | "Facebook" | "LinkedIn" | "TikTok" | "X" | "YouTube" | "GitHub" | "Website";

export type Footer = {
  columns: { heading: string; links: Link[] }[];
  /** Heading over the email, phone and town column. */
  contactHeading: string;
  /** Email sign-up on the right. Leave signupHeading blank to hide it. */
  signupHeading: string;
  /** Web3Forms key for sign-ups only, kept apart from the contact form's key. Blank hides the sign-up. */
  signupAccessKey: string;
  signupText: string;
  signupLabel: string;
  signupButton: string;
  signupSending: string;
  signupDone: string;
  signupError: string;
  signupSubject: string;
  backToTop: string;
  socials: { platform: SocialPlatform; link: string }[];
};

export type Hero = {
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  subheading: string;
  primaryButton: string;
  secondaryButton: string;
  stepsCardTitle: string;
  introCardTitle: string;
  introCardText: string;
  avatar: string;
  checklist: string[];
  sceneImage: string;
  sceneImageMobile: string;
  floatingIcons: string[];
};

export type Work = {
  heading: string;
  note: string;
  allWorkLink: string;
  pageHeading: string;
  pageIntro: string;
  /** First filter button on the Work page, showing every project. */
  filterAll: string;
  searchLabel: string;
  moreFilters: string;
  industryLabel: string;
  typeLabel: string;
  noResults: string;
  featuredButtonPage: string;
  featuredButtonLive: string;
  featuredButtonDemo: string;
  featuredButtonOther: string;
  inviteTile: { show: boolean; title: string; label: string; text: string };
  projectBackLink: string;
  screenshotsHeading: string;
  beforeAfterHeading: string;
  projectCtaHeading: string;
  projectCtaButton: string;
  liveButton: string;
  demoButton: string;
};

export type Package = {
  slug: string;
  name: string;
  /** The regular price. */
  price: string;
  /** Blank when there is no discount, or it had ended when the site was built. */
  discountedPrice: string;
  discountNote: string;
  /** YYYY-MM-DD, the last day of the discount. Blank when it has no end date. */
  discountEnds: string;
  description: string;
  features: string[];
  timeline: string;
  mostPopular: boolean;
  order: number;
  pageIntro: string;
  whoItsFor: string;
  details: Section[];
  screenshots: string[];
};

export type CarePlan = {
  name: string;
  priceYearly: string;
  priceMonthly: string;
  description: string;
  features: string[];
};

export type Pricing = {
  heading: string;
  intro: string;
  buttonText: string;
  popularLabel: string;
  /** Link inside an opened package card, to the package's own page. */
  detailsLink: string;
  /** Shown under the packages, for people who need less than any of them. */
  basicNote: string;
  basicNoteLink: string;
  /** Link from the home page section to the full pricing page. */
  pageLink: string;
  carePlansHeading: string;
  carePlans: CarePlan[];
  notes: string[];
};

export type Process = {
  heading: string;
  steps: { title: string; time: string; text: string }[];
  note: string;
};

export type About = { heading: string; text: string; portrait: string; portraitAlt: string };

export type Faq = { heading: string; items: { question: string; answer: string }[] };

export type Contact = {
  heading: string;
  intro: string;
  nameLabel: string;
  emailLabel: string;
  phoneLabel: string;
  businessLabel: string;
  /** Opens the phone and business name boxes, which start hidden. */
  optionalButton: string;
  packageQuestion: string;
  packagePlaceholder: string;
  notSureOption: string;
  packagesLabel: string;
  servicesLabel: string;
  /** Pop-up form on pages other than home. {item} becomes the package or service clicked. */
  dialogHeading: string;
  dialogIntro: string;
  closeLabel: string;
  prefillMessage: string;
  goalQuestion: string;
  goalPlaceholder: string;
  privacyText: string;
  privacyLinkText: string;
  buttonText: string;
  sendingText: string;
  errorText: string;
  emailPrompt: string;
  formAccessKey: string;
  emailSubject: string;
};

/** `calLink` is the part after cal.com/. Blank hides the calendar and every link to it. */
export type Booking = {
  heading: string;
  intro: string;
  calLink: string;
  fallbackText: string;
  fallbackLink: string;
  promptText: string;
  promptLink: string;
};

export type ThankYou = { heading: string; text: string; workButton: string; homeButton: string };

export type Legal = {
  title: string;
  lastUpdated: string;
  intro: string;
  sections: Section[];
};

export type PackagePage = {
  includedHeading: string;
  whoItsForHeading: string;
  screenshotsHeading: string;
  buttonText: string;
  backLink: string;
};

const SITE_DEFAULTS: Site = {
  studioName: "",
  ownerName: "",
  city: "",
  province: "",
  provinceShort: "",
  country: "",
  siteUrl: "",
  mainButton: "",
  navLinks: [],
  seo: { title: "", description: "", shareImage: "" },
};

export const getSite = (): Site => {
  const d = withDefaults(SITE_DEFAULTS, read<Site>("site.json"));
  return {
    ...d,
    navLinks: list(d.navLinks),
    seo: withDefaults(SITE_DEFAULTS.seo, d.seo ?? {}),
  };
};

/** The live web address. Accepts "example.com" without the https:// part. */
export function getSiteUrl(): URL {
  const address = getSite().siteUrl.trim();
  const url = /^https?:\/\//i.test(address) ? address : `https://${address}`;
  return new URL(URL.canParse(url) ? url : "http://localhost:3000");
}

export const getFooter = (): Footer => {
  const d = withDefaults<Footer>(
    {
      columns: [],
      contactHeading: "",
      signupHeading: "",
      signupAccessKey: "",
      signupText: "",
      signupLabel: "Email address",
      signupButton: "Sign up",
      signupSending: "",
      signupDone: "",
      signupError: "",
      signupSubject: "",
      backToTop: "Back to top",
      socials: [],
    },
    read<Footer>("footer.json"),
  );
  return {
    ...d,
    socials: list(d.socials),
    columns: list(d.columns).map((c) => ({ heading: c?.heading ?? "", links: list(c?.links) })),
  };
};

const HERO_DEFAULTS: Hero = {
  eyebrow: "",
  headingLine1: "",
  headingLine2: "",
  subheading: "",
  primaryButton: "",
  secondaryButton: "",
  stepsCardTitle: "",
  introCardTitle: "",
  introCardText: "",
  avatar: "",
  checklist: [],
  sceneImage: "",
  sceneImageMobile: "",
  floatingIcons: [],
};

export const getHero = (): Hero => {
  const d = withDefaults(HERO_DEFAULTS, read<Hero>("hero.json"));
  return { ...d, checklist: list(d.checklist), floatingIcons: list(d.floatingIcons) };
};

const WORK_DEFAULTS: Work = {
  heading: "",
  note: "",
  allWorkLink: "",
  pageHeading: "",
  pageIntro: "",
  filterAll: "",
  searchLabel: "Search projects",
  moreFilters: "Filters",
  industryLabel: "Industry",
  typeLabel: "Kind of project",
  noResults: "",
  featuredButtonPage: "",
  featuredButtonLive: "",
  featuredButtonDemo: "",
  featuredButtonOther: "",
  inviteTile: { show: false, title: "", label: "", text: "" },
  projectBackLink: "",
  screenshotsHeading: "",
  beforeAfterHeading: "",
  projectCtaHeading: "",
  projectCtaButton: "",
  liveButton: "",
  demoButton: "",
};

export const getWork = (): Work => {
  const d = withDefaults(WORK_DEFAULTS, read<Work>("work.json"));
  return { ...d, inviteTile: withDefaults(WORK_DEFAULTS.inviteTile, d.inviteTile ?? {}) };
};

const PRICING_DEFAULTS: Pricing = {
  heading: "",
  intro: "",
  buttonText: "",
  popularLabel: "",
  detailsLink: "",
  basicNote: "",
  basicNoteLink: "",
  pageLink: "",
  carePlansHeading: "",
  carePlans: [],
  notes: [],
};

export const getPricing = (): Pricing => {
  const d = withDefaults(PRICING_DEFAULTS, read<Pricing>("pricing.json"));
  return {
    ...d,
    notes: list(d.notes),
    carePlans: list(d.carePlans).map((c) => ({
      name: c?.name ?? "",
      priceYearly: c?.priceYearly ?? "",
      priceMonthly: c?.priceMonthly ?? "",
      description: c?.description ?? "",
      features: list(c?.features),
    })),
  };
};

export const getProcess = (): Process => {
  const d = withDefaults<Process>(
    { heading: "", steps: [], note: "" },
    read<Process>("process.json"),
  );
  return {
    ...d,
    steps: list(d.steps).map((st) => ({
      title: st?.title ?? "",
      time: st?.time ?? "",
      text: st?.text ?? "",
    })),
  };
};

export const getAbout = (): About =>
  withDefaults<About>(
    { heading: "", text: "", portrait: "", portraitAlt: "" },
    read<About>("about.json"),
  );

export const getFaq = (): Faq => {
  const d = withDefaults<Faq>({ heading: "", items: [] }, read<Faq>("faq.json"));
  return {
    ...d,
    items: list(d.items).map((i) => ({ question: i?.question ?? "", answer: i?.answer ?? "" })),
  };
};

const CONTACT_DEFAULTS: Contact = {
  heading: "",
  intro: "",
  nameLabel: "",
  emailLabel: "",
  phoneLabel: "",
  businessLabel: "",
  optionalButton: "",
  packageQuestion: "",
  packagePlaceholder: "",
  notSureOption: "",
  packagesLabel: "",
  servicesLabel: "",
  dialogHeading: "",
  dialogIntro: "",
  closeLabel: "Close",
  prefillMessage: "",
  goalQuestion: "",
  goalPlaceholder: "",
  privacyText: "",
  privacyLinkText: "",
  buttonText: "",
  sendingText: "",
  errorText: "",
  emailPrompt: "",
  formAccessKey: "",
  emailSubject: "",
};

export const getContact = (): Contact => {
  const d = withDefaults(CONTACT_DEFAULTS, read<Contact>("contact.json"));
  return d;
};

export const getBooking = (): Booking =>
  withDefaults<Booking>(
    { heading: "", intro: "", calLink: "", fallbackText: "", fallbackLink: "", promptText: "", promptLink: "" },
    read<Booking>("booking.json"),
  );

export const getThankYou = (): ThankYou =>
  withDefaults<ThankYou>(
    { heading: "", text: "", workButton: "", homeButton: "" },
    read<ThankYou>("thank-you.json"),
  );

export type NotFound = { heading: string; text: string; homeButton: string; secondButton: string; secondLink: string };

export const getNotFound = (): NotFound =>
  withDefaults<NotFound>(
    { heading: "Page not found", text: "", homeButton: "Back to the home page", secondButton: "", secondLink: "" },
    read<NotFound>("not-found.json"),
  );

export const getPackagePage = (): PackagePage =>
  withDefaults<PackagePage>(
    {
      includedHeading: "",
      whoItsForHeading: "",
      screenshotsHeading: "",
      buttonText: "",
      backLink: "",
    },
    read<PackagePage>("package-page.json"),
  );

export const getLegal = (page: "privacy" | "terms"): Legal => {
  const d = withDefaults<Legal>(
    { title: "", lastUpdated: "", intro: "", sections: [] },
    read<Legal>(`legal/${page}.json`),
  );
  return { ...d, sections: list(d.sections) };
};

/** Reads every .json file in a content folder. The file name becomes the page address (slug). */
function readFolder<T>(folder: string): (Partial<T> & { slug: string })[] {
  let files: string[];
  try {
    files = fs.readdirSync(path.join(CONTENT_DIR, folder));
  } catch {
    return [];
  }
  return files
    .filter((f) => f.endsWith(".json"))
    .map((f) => ({ ...read<Partial<T>>(`${folder}/${f}`), slug: f.replace(/\.json$/, "") }));
}

const FUNDING_DEFAULTS = {
  /* The note under the prices */
  heading: "",
  text: "",
  disclaimer: "",
  linkText: "",
  link: "",
  buttonText: "",
  /* The /funding pages */
  pageHeading: "",
  pageIntro: "",
  searchLabel: "Search",
  noResults: "",
  lastUpdatedLabel: "Last updated",
  pageDisclaimer: "",
  programsHeading: "",
  whoItsForLabel: "",
  officialLinkText: "",
  sourceLinkText: "",
  backLink: "",
  pageCtaHeading: "",
};
export type Funding = typeof FUNDING_DEFAULTS;

export const getFunding = (): Funding => withDefaults(FUNDING_DEFAULTS, read<Funding>("funding.json"));

export type FundingProgram = { name: string; funder: string; summary: string; whoItsFor: string; link: string };

export type FundingPlace = {
  slug: string;
  name: string;
  fullName: string;
  image: string;
  summary: string;
  order: number;
  /** YYYY-MM-DD, as the CMS date field saves it. */
  lastUpdated: string;
  source: string;
  programs: FundingProgram[];
};

/** One JSON file per place in content/funding-places, sorted by `order`. */
export function getFundingPlaces(): FundingPlace[] {
  return readFolder<FundingPlace>("funding-places")
    .map((d) => ({
      slug: d.slug,
      name: d.name ?? "",
      fullName: d.fullName ?? "",
      image: d.image ?? "",
      summary: d.summary ?? "",
      order: Number(d.order ?? 999),
      lastUpdated: d.lastUpdated ?? "",
      source: d.source ?? "",
      programs: list(d.programs).map((p) => ({
        name: p?.name ?? "",
        funder: p?.funder ?? "",
        summary: p?.summary ?? "",
        whoItsFor: p?.whoItsFor ?? "",
        link: p?.link ?? "",
      })),
    }))
    .sort(byOrder);
}

export type Service = { name: string; summary: string; examples: string[]; tools: string; hidden?: boolean };

export type Services = {
  heading: string;
  intro: string;
  buttonText: string;
  examplesHeading: string;
  /** Link under each service that opens the enquiry form with it chosen. */
  askLink: string;
  note: string;
  homeHeading: string;
  homeIntro: string;
  homeLink: string;
  /** `id` is made from the heading, for links like /services#back-office. */
  groups: { id: string; heading: string; items: Service[] }[];
};

export const getServices = (): Services => {
  const d = withDefaults<Services>(
    { heading: "", intro: "", buttonText: "", examplesHeading: "", askLink: "", note: "", homeHeading: "", homeIntro: "", homeLink: "", groups: [] },
    read<Services>("services.json"),
  );
  return {
    ...d,
    groups: list(d.groups).map((g) => ({
      id: (g?.heading ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      heading: g?.heading ?? "",
      // Hidden services stay in the CMS but don't appear on the site or in the contact form.
      items: list(g?.items).filter((i) => !i?.hidden).map((i) => ({
        name: i?.name ?? "",
        summary: i?.summary ?? "",
        examples: list(i?.examples),
        tools: i?.tools ?? "",
      })),
    })),
  };
};

const byOrder =(a: { order: number; title?: string; name?: string }, b: typeof a) =>
  a.order - b.order || (a.title ?? a.name ?? "").localeCompare(b.title ?? b.name ?? "");

/** All showcase projects, one JSON file each in content/showcase, sorted by `order`. */
export function getProjects(): Project[] {
  return readFolder<Project>("showcase")
    .map((d) => ({
      slug: d.slug,
      title: d.title ?? "",
      type: [d.type ?? []].flat(),
      industry: d.industry ?? "",
      status: d.status ?? "",
      summary: d.summary ?? "",
      cover: d.cover ?? "",
      screenshots: d.screenshots ?? [],
      beforeAfter: (d.beforeAfter ?? []).filter((p) => p?.before && p?.after),
      mobileScreenshot: d.mobileScreenshot ?? "",
      liveUrl: d.liveUrl ?? "",
      demoUrl: d.demoUrl ?? "",
      tags: d.tags ?? [],
      featured: Boolean(d.featured),
      order: Number(d.order ?? 999),
      hasPage: Boolean(d.hasPage),
      details: d.details ?? [],
    }))
    .sort(byOrder);
}

/** All website packages, one JSON file each in content/packages, sorted by `order`. */
export function getPackages(): Package[] {
  return readFolder<Package>("packages")
    .map((d) => ({
      slug: d.slug,
      name: d.name ?? "",
      price: d.price ?? "",
      discountedPrice: discountEnded(d.discountEnds ?? "") ? "" : (d.discountedPrice ?? "").trim(),
      discountNote: d.discountNote ?? "",
      discountEnds: d.discountEnds ?? "",
      description: d.description ?? "",
      features: d.features ?? [],
      timeline: d.timeline ?? "",
      mostPopular: Boolean(d.mostPopular),
      order: Number(d.order ?? 999),
      pageIntro: d.pageIntro ?? "",
      whoItsFor: d.whoItsFor ?? "",
      details: d.details ?? [],
      screenshots: d.screenshots ?? [],
    }))
    .sort(byOrder);
}
