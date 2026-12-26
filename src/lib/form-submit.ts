// ───────────────────────────────────────────────────────────────────────────
// Estimate form delivery. Provider is chosen in site.config.json → form.
//
//   formspree    POST to https://formspree.io/f/<formspreeId>
//   ghl-webhook  POST JSON to a GoHighLevel workflow "Inbound Webhook" URL
//   demo         not connected — NEVER reports success
//
// Success is returned only when the receiving service answers 2xx. Network
// failures, CORS blocks, and non-2xx answers all return { status: "error" }.
// No secrets live here: a Formspree ID and a GHL inbound-webhook URL are
// public form endpoints by design (private API keys must never go in this file).
// ───────────────────────────────────────────────────────────────────────────
import { siteConfig } from "@/config";
import { BUSINESS_NAME } from "./site-config";

export type EstimateValues = {
  name: string;
  phone: string;
  email: string;
  service: string;
  details: string;
};

export type SubmitResult =
  { status: "success" } | { status: "demo" } | { status: "error"; message: string };

// VITE_FORMSPREE_ID (build-time, set only in the Vercel Production environment once Formspree has
// confirmed the recipient) switches the form to Formspree without a code change. With it unset the
// form stays on whatever site.config.json says ("demo": never reports success).
const envFormspreeId = (import.meta.env["VITE_FORMSPREE_ID"] as string | undefined)?.trim() ?? "";
const webhookUrl = siteConfig.form.webhookUrl;
const provider = envFormspreeId ? "formspree" : siteConfig.form.provider;
const formspreeId = envFormspreeId || siteConfig.form.formspreeId;

function providerConfigured() {
  if (provider === "formspree") return /^[A-Za-z0-9_-]+$/.test(formspreeId);
  if (provider === "ghl-webhook") return /^https:\/\//i.test(webhookUrl);
  return false;
}

export const FORM_IS_LIVE = providerConfigured();
export const FORM_IS_DEMO = !FORM_IS_LIVE;

const GENERIC_ERROR = "We couldn't send your request.";
const SUBMIT_TIMEOUT_MS = 15000;

export async function submitEstimate(
  values: EstimateValues,
  honeypot: string,
): Promise<SubmitResult> {
  if (honeypot) return { status: "error", message: GENERIC_ERROR }; // bot filled the hidden field
  if (FORM_IS_DEMO) return { status: "demo" };

  const common = {
    name: values.name.trim(),
    phone: values.phone.trim(),
    // Optional: only sent when given, so Formspree never receives an empty email.
    ...(values.email.trim() ? { email: values.email.trim() } : {}),
    service: values.service,
    message: values.details.trim(),
    business: BUSINESS_NAME,
    page: typeof window !== "undefined" ? window.location.href : "",
  };

  // A stalled network must not leave the button on "Sending…" forever.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);
  try {
    let res: Response;
    if (provider === "formspree") {
      res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...common, _subject: `New estimate request — ${BUSINESS_NAME}` }),
      });
    } else {
      res = await fetch(webhookUrl, {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: common.name,
          phone: common.phone,
          ...(common.email ? { email: common.email } : {}),
          service_needed: common.service,
          message: common.message,
          source: "website-estimate-form",
          business: common.business,
          page: common.page,
        }),
      });
    }
    if (res.ok) return { status: "success" };
    return { status: "error", message: GENERIC_ERROR };
  } catch {
    return { status: "error", message: GENERIC_ERROR };
  } finally {
    clearTimeout(timer);
  }
}
