/*
 * Vercel Function for the quote form on /contact/ (POST /api/rfq).
 * It checks the required fields, writes the request to the Vercel runtime log, and sends the
 * visitor to /thank-you/. It does not email anyone yet: connect an email service here to do that.
 * Vercel limits a request body to 4.5 MB, so larger drawings must be sent by email.
 */

const redirect = (request, to) => Response.redirect(new URL(to, request.url), 303);

export async function POST(request) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return redirect(request, "/contact/?sent=0#get-a-quote");
  }
  const get = (key) => String(form.get(key) ?? "").trim().slice(0, 5000);

  // Honeypot: people never see this field, bots fill it in. Pretend it worked.
  if (get("company_website")) return redirect(request, "/thank-you/");

  const rfq = {
    at: new Date().toISOString(),
    name: get("name"),
    company: get("company"),
    email: get("email"),
    category: get("category"),
    quantity: get("quantity"),
    targetPrice: get("target_price"),
    details: get("details"),
  };
  if (!rfq.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rfq.email) || !rfq.details) {
    return redirect(request, "/contact/?sent=0#get-a-quote");
  }
  const file = form.get("file");
  if (file && typeof file === "object" && file.size > 0) rfq.file = { name: file.name, size: file.size };

  console.log("RFQ " + JSON.stringify(rfq));
  return redirect(request, "/thank-you/");
}

export function GET(request) {
  return redirect(request, "/contact/");
}
