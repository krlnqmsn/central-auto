const GUPSHUP_ENDPOINT = "https://api.gupshup.io/wa/api/v1/msg";
const RATE_LIMIT_MAX = 10;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

const rateHits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(ip: string) {
  const now = Date.now();
  const entry = rateHits.get(ip);
  if (!entry || entry.resetAt <= now) {
    rateHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function digits(value: string) {
  return value.replace(/\D/g, "");
}

function todayISO() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function formatDate(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return date;
  const [y, m, d] = date.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  if (Number.isNaN(dt.getTime())) return date;
  return dt.toLocaleDateString("en-PH", {
    weekday: "short",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatTime(time: string) {
  if (!/^\d{2}:\d{2}$/.test(time)) return time;
  const [h, m] = time.split(":").map(Number);
  if (h < 0 || h > 23 || m < 0 || m > 59) return time;
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
}

function formatDateTime(date: string, time: string) {
  return `${formatDate(date)} at ${formatTime(time)}`;
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return Response.json({ ok: false, error: "Too many inquiries. Please wait a few minutes and try again." }, { status: 429 });
  }

  let payload: Record<string, unknown>;
  try {
    const body = await request.json();
    if (!body || typeof body !== "object") throw new Error("Invalid body");
    payload = body as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const name = text(payload.name);
  const email = text(payload.email);
  const phone = text(payload.phone);
  const car = text(payload.car);
  const deliveryDate = text(payload.deliveryDate);
  const deliveryTime = text(payload.deliveryTime);
  const deliveryLocation = text(payload.deliveryLocation);
  const returnDate = text(payload.returnDate);
  const returnTime = text(payload.returnTime);
  const returnLocation = text(payload.returnLocation);
  const message = text(payload.message);
  const website = text(payload.website);

  // Honeypot: silently accept bot submissions without sending anything.
  if (website) return Response.json({ ok: true });

  if (!name) return Response.json({ ok: false, error: "Please enter your full name." }, { status: 400 });
  if (digits(phone).length < 7) return Response.json({ ok: false, error: "Please enter a phone or mobile number." }, { status: 400 });
  if (email && !/^\S+@\S+\.\S+$/.test(email)) return Response.json({ ok: false, error: "That email address does not look right." }, { status: 400 });
  if (!car) return Response.json({ ok: false, error: "Please choose a car, or select Not sure yet." }, { status: 400 });

  if (!/^\d{4}-\d{2}-\d{2}$/.test(deliveryDate)) return Response.json({ ok: false, error: "Delivery date is invalid." }, { status: 400 });
  if (deliveryDate < todayISO()) return Response.json({ ok: false, error: "Delivery date cannot be in the past." }, { status: 400 });
  if (!/^\d{2}:\d{2}$/.test(deliveryTime)) return Response.json({ ok: false, error: "Delivery time is invalid." }, { status: 400 });
  if (!deliveryLocation) return Response.json({ ok: false, error: "Please select a delivery location." }, { status: 400 });

  if (!/^\d{4}-\d{2}-\d{2}$/.test(returnDate)) return Response.json({ ok: false, error: "Return date is invalid." }, { status: 400 });
  if (returnDate < deliveryDate) return Response.json({ ok: false, error: "Return date cannot be before the delivery date." }, { status: 400 });
  if (!/^\d{2}:\d{2}$/.test(returnTime)) return Response.json({ ok: false, error: "Return time is invalid." }, { status: 400 });
  if (!returnLocation) return Response.json({ ok: false, error: "Please select a return location." }, { status: 400 });

  if (
    name.length > 120 ||
    email.length > 200 ||
    phone.length > 40 ||
    car.length > 120 ||
    deliveryLocation.length > 200 ||
    returnLocation.length > 200 ||
    message.length > 4000
  ) {
    return Response.json({ ok: false, error: "Some details are too long. Please shorten them and try again." }, { status: 400 });
  }

  const apiKey = process.env.GUPSHUP_API_KEY?.trim();
  const source = digits(process.env.GUPSHUP_SOURCE ?? "");
  const recipient = digits(process.env.GUPSHUP_RECIPIENT ?? "");
  const appName = process.env.GUPSHUP_APP_NAME?.trim() ?? "";

  if (!apiKey || !source || !recipient) {
    console.error("[gupshup] Missing GUPSHUP_API_KEY, GUPSHUP_SOURCE, or GUPSHUP_RECIPIENT.");
    return Response.json({ ok: false, error: "The inquiry service is not configured." }, { status: 500 });
  }

  const messageText = [
    "🚗 NEW RENTAL INQUIRY",
    "Central Auto",
    "",
    "Hello! You have received a new car rental inquiry through your website. Here are the customer's details:",
    "",
    "━━━━━━━━━━━━━━━━",
    "",
    "👤 CUSTOMER INFORMATION",
    "",
    `Name: ${name}`,
    `📞 Phone: ${phone}`,
    `📧 Email: ${email || "N/A"}`,
    "",
    "━━━━━━━━━━━━━━━━",
    "",
    "🚘 RENTAL DETAILS",
    "",
    `Car: ${car}`,
    "",
    `📅 Delivery Date & Time: ${formatDateTime(deliveryDate, deliveryTime)}`,
    `📍 Delivery Location: ${deliveryLocation}`,
    "",
    `📅 Return Date & Time: ${formatDateTime(returnDate, returnTime)}`,
    `📍 Return Location: ${returnLocation}`,
    "",
    "━━━━━━━━━━━━━━━━",
    "",
    "💬 CUSTOMER MESSAGE",
    "",
    message || "N/A",
    "",
    "━━━━━━━━━━━━━━━━",
    "",
    "🔔 ACTION REQUIRED",
    "",
    "Please review the inquiry and contact the customer to assist with their rental request.",
    "",
    "Thank you for choosing Central Auto! 🚘",
  ].join("\n").slice(0, 4000);

  const form = new URLSearchParams();
  form.set("channel", "whatsapp");
  form.set("source", source);
  form.set("destination", recipient);
  form.set("message", JSON.stringify({ type: "text", text: messageText }));
  if (appName) form.set("src.name", appName);

  try {
    const response = await fetch(GUPSHUP_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        apikey: apiKey,
      },
      body: form,
      cache: "no-store",
    });

    const raw = await response.text();
    let result: { status?: string; messageId?: string } | null = null;
    try {
      result = JSON.parse(raw) as { status?: string; messageId?: string };
    } catch {
      result = null;
    }

    if (!response.ok) {
      console.error("[gupshup] Send failed:", response.status, raw.slice(0, 500));
      return Response.json({ ok: false, error: "WhatsApp could not accept the message. Please try again." }, { status: 502 });
    }

    if (result?.status && result.status !== "submitted" && result.status !== "success") {
      console.error("[gupshup] Unexpected status:", response.status, raw.slice(0, 500));
      return Response.json({ ok: false, error: "WhatsApp could not accept the message. Please try again." }, { status: 502 });
    }

    return Response.json({ ok: true, messageId: result?.messageId ?? null });
  } catch (error) {
    console.error("[gupshup] Request failed:", error);
    return Response.json({ ok: false, error: "We could not reach WhatsApp. Please try again." }, { status: 502 });
  }
}
