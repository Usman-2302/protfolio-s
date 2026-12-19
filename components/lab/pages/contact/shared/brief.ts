// LAB ONLY. The Contact page's data and logic, shared by both directions: the fields, validation, the brief
// composed as plain text (for WhatsApp and email, which really send today), and the form's delivery seam.
import { packages } from "@/content/mock";
import { process } from "@/content/process";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";
import type { ServiceSlug } from "@/content/types";

export { site };

export type Brief = { name: string; reach: string; business: string; link: string; service: ServiceSlug | "not-sure" | ""; budget: string; message: string };
export const empty: Brief = { name: "", reach: "", business: "", link: "", service: "", budget: "", message: "" };
export type Field = keyof Brief;
export type Errors = Partial<Record<Field, string>>;

export const serviceOptions = [
  ...services.map((s) => ({ id: s.slug as Brief["service"], label: s.name })),
  { id: "not-sure" as const, label: "Not sure yet" },
];

/** Budget ranges, anchored on the package prices (mock until Samra confirms: content/mock.ts). */
export const budgets = [
  { id: "under", label: `Under ${packages[0].price}` },
  ...packages.slice(0, -1).map((p, i) => ({ id: `b${i}`, label: `${p.price} to ${packages[i + 1].price}` })),
  { id: "over", label: `${packages[packages.length - 1].price} or more` },
  { id: "unsure", label: "Not sure yet" },
];
export const budgetsMock = true;

/** Required: name, a way to know the business (business or link), and a message. Everything else helps. */
export function validate(b: Brief): Errors {
  const e: Errors = {};
  if (!b.name.trim()) e.name = "Tell me your name, so I know who to reply to.";
  const r = b.reach.trim();
  if (!r) e.reach = "Add a WhatsApp number or an email, so I can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r) && (r.replace(/\D/g, "").length < 7 || /[^\d\s+()-]/.test(r)))
    e.reach = "That isn't a number or an email I can reply to. For a number, include the country code.";
  if (!b.business.trim() && !b.link.trim()) e.business = "Add your business name, or a link to your page below.";
  if (b.link.trim() && !/^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(b.link.trim()) && !/^@[\w.]+$/.test(b.link.trim()))
    e.link = "That doesn't look like a link. Paste the page address, or your @handle.";
  if (b.message.trim().length < 10) e.message = "A line or two about what you need is enough.";
  return e;
}

const serviceLabel = (id: Brief["service"]) => serviceOptions.find((s) => s.id === id)?.label ?? "";
const budgetLabel = (id: string) => budgets.find((x) => x.id === id)?.label ?? "";

/** The brief as a message she can read in WhatsApp or email. */
export function compose(b: Brief, caseTitle?: string) {
  return [
    `Hi Samra, I'm ${b.name.trim() || "..."}${b.business.trim() ? ` from ${b.business.trim()}` : ""}.`,
    caseTitle && `I saw your ${caseTitle} work.`,
    b.service && `I'm interested in: ${serviceLabel(b.service)}.`,
    b.budget && `Budget: ${budgetLabel(b.budget)}.`,
    b.link.trim() && `My page: ${b.link.trim()}`,
    b.reach.trim() && `Reply to: ${b.reach.trim()}`,
    b.message.trim() && `\n${b.message.trim()}`,
  ].filter(Boolean).join("\n");
}
export const waHref = (text: string) => `https://wa.me/${site.whatsapp.number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
export const mailHref = (text: string, b: Brief) =>
  `mailto:${site.email}?subject=${encodeURIComponent(`Project brief${b.business.trim() ? `: ${b.business.trim()}` : ""}`)}&body=${encodeURIComponent(text)}`;

export type SendState = "idle" | "sending" | "sent" | "error";

/**
 * TODO: delivery. The form is not wired to any inbox yet (EXPERIENCE.md: "submission wired later").
 * This seam only simulates the round trip so every state can be designed and checked in the lab. Before launch,
 * replace the body with the real call (an API route or form service) and keep the same contract:
 * resolve on success, reject with a message on failure. WhatsApp and email already send for real.
 */
export async function sendBrief(b: Brief, opts: { fail?: boolean } = {}): Promise<void> {
  void b;
  await new Promise((r) => setTimeout(r, 1200));
  if (opts.fail) throw new Error("The brief didn't go through. Your words are still here: try again, or send them on WhatsApp.");
}
export const deliveryWired = false;

/** From the URL: ?service=<slug> preselects; ?case=<slug> is mentioned in the brief. */
export function fromQuery(q: URLSearchParams): { service: Brief["service"]; caseTitle?: string } {
  const svc = q.get("service");
  const cs = q.get("case");
  const project = cs ? projects.find((p) => p.slug === cs) : undefined;
  return {
    service: services.some((s) => s.slug === svc) ? (svc as ServiceSlug) : project?.services[0] ?? "",
    caseTitle: project?.title,
  };
}

/** What happens next. Facts from content/process.ts and the form itself. TODO: add the reply time once Samra confirms it. */
export const next = [
  { k: "I reply", t: "I read every brief myself and reply on the WhatsApp number or email you give.", slot: null as string | null },
  { k: "We talk", t: process[0].text, slot: null },
  { k: "You get an answer", t: `${process[0].get} Then, if we go ahead, ${process[1].get.charAt(0).toLowerCase()}${process[1].get.slice(1)}`, slot: null },
];
