// Editable content for the Bond Lead Gen exhibit. Copy is reproduced verbatim
// from the original site.

export const IMG = "/projects/bond-lead-gen";

export interface ProcessStep {
  icon: string; // path under IMG
  alt: string;
  label: string;
  body: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    icon: `${IMG}/icon-phone.png`,
    alt: "Icon of a phone",
    label: "FREE Discovery Call",
    body: "Hop on a call with us to see how we can help you with our lead generation process",
  },
  {
    icon: `${IMG}/icon-person.png`,
    alt: "Icon of ideal client",
    label: "Find Your Ideal Clients",
    body: "Identify the clients that are most valuable to you and let us find them",
  },
  {
    icon: `${IMG}/icon-calendar.png`,
    alt: "Icon of a calendar",
    label: "Get on Calls and Grow",
    body: "Watch your calendar fill up with meetings and skyrocket your growth!",
  },
];

export interface Testimonial {
  /** The full quote; `highlight` is the phrase given the green underline. */
  pre: string;
  highlight: string;
  post: string;
  logo: string;
  logoAlt: string;
  name: string;
  role: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    pre: "",
    highlight: "Completely exceeded",
    post: " our expectations",
    logo: `${IMG}/ecpw-logo.png`,
    logoAlt: "Logo for East Coast Pressure Wash",
    name: "Colin McCarron",
    role: "Co-Founder of East Coast Pressure Wash",
  },
  {
    pre: "",
    highlight: "I Couldn't Be Happier",
    post: " ...",
    logo: `${IMG}/smd-logo.png`,
    logoAlt: "Logo for Suspenseful Mobile Detailing",
    name: "Andrew Bunnell",
    role: "Founder of Suspenseful Mobile Detailing",
  },
];

export interface Service {
  image: string;
  alt: string;
  title: string;
  body: string;
  align: "left" | "right";
}

export const SERVICES: Service[] = [
  {
    image: `${IMG}/instantly.png`,
    alt: "Instantly.ai dashboard",
    title: "Cold Email Outreach",
    body: "We utilize top of the line cold email software, Instantly.ai, to bring more calls and clients to your business with mass, personalized cold email campaigns.",
    align: "left",
  },
  {
    image: `${IMG}/webflow.png`,
    alt: "Sample Webflow website on a computer",
    title: "Website Development",
    body: "We also build website landing pages for businesses that need a refresh to their site to improve their credibility for their new leads. We use Webflow's development software.",
    align: "right",
  },
];

export const SERVICES_DROPDOWN = [
  "UI/UX Design",
  "Webflow Development",
  "SEO Marketing",
];
