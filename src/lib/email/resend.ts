import { Resend } from "resend";
import { restaurantInfo } from "@/data/restaurantInfo";

export interface EmailSendResult {
  sent: boolean;
  messageId?: string;
  error?: string;
}

export function isResendConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY);
}

function getResendClient(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

function getFromAddress(): string {
  // Custom verified domain in RESEND_FROM_EMAIL for production; falls back to Resend onboarding sender (Gmail domains cannot verify DMARC directly as From)
  return (
    process.env.RESEND_FROM_EMAIL ||
    "tandùr Kitchen & Bar <onboarding@resend.dev>"
  );
}

function getStaffInbox(): string {
  return (
    process.env.STAFF_EMAIL ||
    process.env.STAFF_RESERVATIONS_EMAIL ||
    process.env.STAFF_EVENTS_EMAIL ||
    restaurantInfo.email
  );
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function wrapEmailLayout(options: {
  theme: "kitchen" | "bar";
  eyebrow: string;
  heading: string;
  bodyHtml: string;
}) {
  const isBar = options.theme === "bar";
  const bgOuter = isBar ? "#120B08" : "#FAF6F0";
  const bgCard = isBar ? "#1A120D" : "#FFFFFF";
  const border = isBar ? "#3D2B1F" : "#ECE2D0";
  const textMain = isBar ? "#F5ECE0" : "#1A110B";
  const textMuted = isBar ? "#C4B3A1" : "#5A4538";
  const accent = isBar ? "#BA8F4D" : "#9E4B2F";

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /></head>
<body style="margin:0;padding:24px 12px;background:${bgOuter};font-family:Georgia,'Times New Roman',serif;color:${textMain};">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:${bgCard};border:1px solid ${border};border-radius:16px;overflow:hidden;">
    <tr>
      <td style="padding:28px 32px 20px;border-bottom:1px solid ${border};text-align:center;">
        <div style="font-size:11px;letter-spacing:3px;text-transform:uppercase;color:${accent};font-family:Arial,sans-serif;font-weight:700;margin-bottom:8px;">
          ${escapeHtml(options.eyebrow)}
        </div>
        <h1 style="margin:0;font-size:28px;font-weight:400;color:${textMain};">${escapeHtml(options.heading)}</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 32px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.65;color:${textMain};">
        ${options.bodyHtml}
      </td>
    </tr>
    <tr>
      <td style="padding:20px 32px;border-top:1px solid ${border};font-family:Arial,sans-serif;font-size:12px;color:${textMuted};text-align:center;">
        <p style="margin:0 0 6px;"><strong>${escapeHtml(restaurantInfo.legalName)}</strong> • ${escapeHtml(restaurantInfo.address.formatted)}</p>
        <p style="margin:0;">${escapeHtml(restaurantInfo.phoneFormatted)} • Daily 12:00 PM – 10:00 PM</p>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

async function safeSend(payload: {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<EmailSendResult> {
  const client = getResendClient();
  if (!client) {
    return { sent: false, error: "RESEND_API_KEY not configured" };
  }
  try {
    const res = await client.emails.send({
      from: getFromAddress(),
      to: payload.to,
      subject: payload.subject,
      html: payload.html,
      replyTo: payload.replyTo,
    });
    if (res.error) {
      return { sent: false, error: res.error.message };
    }
    return { sent: true, messageId: res.data?.id };
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : "Email dispatch failed",
    };
  }
}

export async function sendReservationEmails(data: {
  referenceId: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  partySize: number;
  experience: "kitchen" | "bar";
  seatingPreference: string;
  specialRequests?: string;
}): Promise<{ customer: EmailSendResult; staff: EmailSendResult }> {
  const isBar = data.experience === "bar";
  const areaTitle = isBar ? "tandùr Bar & Kitchen" : "tandùr Kitchen";

  const customerHtml = wrapEmailLayout({
    theme: isBar ? "bar" : "kitchen",
    eyebrow: isBar ? "Bar & Kitchen Request Received" : "Dining Request Received",
    heading: `We Received Your Request, ${data.name}`,
    bodyHtml: `
      <p>Thank you for requesting a ${isBar ? "bar seat" : "table"} at <strong>${escapeHtml(areaTitle)}</strong> in Oakville.</p>
      <p><strong>Important:</strong> Your request is currently <strong>Pending Staff Confirmation</strong>. Our host team will review availability and confirm with you shortly.</p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="8" style="margin:18px 0;border:1px solid #BA8F4D44;border-radius:10px;font-size:13px;">
        <tr><td><strong>Reference ID</strong></td><td>${escapeHtml(data.referenceId)}</td></tr>
        <tr><td><strong>Experience</strong></td><td>${escapeHtml(areaTitle)} (${escapeHtml(data.seatingPreference)})</td></tr>
        <tr><td><strong>Date &amp; Time</strong></td><td>${escapeHtml(data.date)} at ${escapeHtml(data.time)}</td></tr>
        <tr><td><strong>Party Size</strong></td><td>${data.partySize} Guests</td></tr>
        ${data.specialRequests ? `<tr><td><strong>Notes</strong></td><td>${escapeHtml(data.specialRequests)}</td></tr>` : ""}
      </table>
      <p style="font-size:12px;opacity:0.85;">Need to modify your request? Call us directly at ${escapeHtml(restaurantInfo.phoneFormatted)} and reference <strong>${escapeHtml(data.referenceId)}</strong>.</p>
    `,
  });

  const staffHtml = wrapEmailLayout({
    theme: "kitchen",
    eyebrow: "New Reservation Request",
    heading: `${data.referenceId} • ${data.name}`,
    bodyHtml: `
      <p>A new <strong>${isBar ? "Bar & Kitchen" : "Kitchen"}</strong> reservation request requires review in the Admin Dashboard.</p>
      <ul>
        <li><strong>Guest:</strong> ${escapeHtml(data.name)} (${escapeHtml(data.phone)} / ${escapeHtml(data.email)})</li>
        <li><strong>Date &amp; Time:</strong> ${escapeHtml(data.date)} at ${escapeHtml(data.time)}</li>
        <li><strong>Party Size:</strong> ${data.partySize} Guests</li>
        <li><strong>Seating:</strong> ${escapeHtml(data.seatingPreference)}</li>
        <li><strong>Notes:</strong> ${escapeHtml(data.specialRequests || "None")}</li>
      </ul>
    `,
  });

  const [customer, staff] = await Promise.all([
    safeSend({
      to: data.email,
      subject: `${data.referenceId} — Your ${areaTitle} Request (Pending Confirmation)`,
      html: customerHtml,
      replyTo: restaurantInfo.email,
    }),
    safeSend({
      to: getStaffInbox(),
      subject: `[Action Required] ${data.referenceId} • ${isBar ? "Bar" : "Kitchen"} Request (${data.date} ${data.time})`,
      html: staffHtml,
      replyTo: data.email,
    }),
  ]);

  return { customer, staff };
}

export async function sendReservationStatusEmail(data: {
  referenceId: string;
  name: string;
  email: string;
  date: string;
  time: string;
  partySize: number;
  experience: "kitchen" | "bar";
  status: string;
  staffNote?: string;
}): Promise<EmailSendResult> {
  const statusLabels: Record<string, string> = {
    confirmed: "Confirmed",
    declined: "Unable to Accommodate",
    cancelled: "Cancelled",
    contacted: "Update From Our Host Team",
  };
  const label = statusLabels[data.status] || data.status;

  const html = wrapEmailLayout({
    theme: data.experience === "bar" ? "bar" : "kitchen",
    eyebrow: `Reservation ${label}`,
    heading: `Booking Update: ${label}`,
    bodyHtml: `
      <p>Hello ${escapeHtml(data.name)},</p>
      <p>Your reservation request (<strong>${escapeHtml(data.referenceId)}</strong>) for <strong>${data.partySize} guests</strong> on <strong>${escapeHtml(data.date)} at ${escapeHtml(data.time)}</strong> has been updated to: <strong>${escapeHtml(label)}</strong>.</p>
      ${data.staffNote ? `<p><strong>Message from our team:</strong> ${escapeHtml(data.staffNote)}</p>` : ""}
      <p>If you have any questions, please call ${escapeHtml(restaurantInfo.phoneFormatted)}.</p>
    `,
  });

  return safeSend({
    to: data.email,
    subject: `${data.referenceId} — Reservation ${label} | tandùr Kitchen & Bar`,
    html,
  });
}

export async function sendCateringEmails(data: {
  referenceId: string;
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  eventTime: string;
  eventType: string;
  guestCount: number;
  serviceType: string;
  venueAddress: string;
  dietaryPreferences: string[];
  selectedDishes: string[];
  additionalNotes?: string;
}): Promise<{ customer: EmailSendResult; staff: EmailSendResult }> {
  const dishHtml =
    data.selectedDishes.length > 0
      ? `<ul>${data.selectedDishes.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}</ul>`
      : "<p>Custom menu recommendations requested from chef.</p>";

  const customerHtml = wrapEmailLayout({
    theme: "kitchen",
    eyebrow: "Catering Enquiry Received",
    heading: `Thank You, ${data.name}`,
    bodyHtml: `
      <p>We have received your catering enquiry (<strong>${escapeHtml(data.referenceId)}</strong>). Our Oakville events team will review your guest count, service selection, and dish preferences and follow up with a custom proposal.</p>
      <p><strong>Event Summary:</strong> ${escapeHtml(data.eventType)} • ${data.guestCount} Guests • ${escapeHtml(data.eventDate)} at ${escapeHtml(data.eventTime)}</p>
      <p><strong>Service Style:</strong> ${escapeHtml(data.serviceType)} • <strong>Venue:</strong> ${escapeHtml(data.venueAddress)}</p>
      <p><strong>Selected Dishes:</strong></p>
      ${dishHtml}
    `,
  });

  const staffHtml = wrapEmailLayout({
    theme: "kitchen",
    eyebrow: "New Catering Lead",
    heading: `${data.referenceId} • ${data.guestCount} Guests`,
    bodyHtml: `
      <ul>
        <li><strong>Contact:</strong> ${escapeHtml(data.name)} | ${escapeHtml(data.phone)} | ${escapeHtml(data.email)}</li>
        <li><strong>Event:</strong> ${escapeHtml(data.eventType)} on ${escapeHtml(data.eventDate)} at ${escapeHtml(data.eventTime)}</li>
        <li><strong>Service:</strong> ${escapeHtml(data.serviceType)}</li>
        <li><strong>Location:</strong> ${escapeHtml(data.venueAddress)}</li>
        <li><strong>Dietary:</strong> ${escapeHtml(data.dietaryPreferences.join(", ") || "Standard")}</li>
        <li><strong>Notes:</strong> ${escapeHtml(data.additionalNotes || "None")}</li>
      </ul>
      <p><strong>Requested Dishes:</strong></p>
      ${dishHtml}
    `,
  });

  const [customer, staff] = await Promise.all([
    safeSend({
      to: data.email,
      subject: `${data.referenceId} — tandùr Catering Enquiry Received`,
      html: customerHtml,
      replyTo: restaurantInfo.email,
    }),
    safeSend({
      to: getStaffInbox(),
      subject: `[Catering Lead] ${data.referenceId} • ${data.guestCount} Guests (${data.eventDate})`,
      html: staffHtml,
      replyTo: data.email,
    }),
  ]);

  return { customer, staff };
}

export async function sendPrivateDiningEmails(data: {
  referenceId: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  eventDate: string;
  eventTime: string;
  guestCount: number;
  preferredSpace: string;
  eventType: string;
  menuPreference?: string;
  additionalNotes?: string;
}): Promise<{ customer: EmailSendResult; staff: EmailSendResult }> {
  const spaceLabelMap: Record<string, string> = {
    "large-group": "Large Group Booking (From 20 Guests)",
    "full-buyout": "Full Venue Buyout (50–80 Guests)",
    "private-booths": "Reserved Dining Room Tables",
    "cocktail-lounge": "Bar & Dining Room Tables",
  };
  const spaceDisplay = spaceLabelMap[data.preferredSpace] || data.preferredSpace;

  const customerHtml = wrapEmailLayout({
    theme: "kitchen",
    eyebrow: "Group Dining Enquiry Received",
    heading: `Thank You, ${data.name}`,
    bodyHtml: `
      <p>Your group dining request (<strong>${escapeHtml(data.referenceId)}</strong>) has been received and is pending confirmation by our Oakville Hospitality Coordinator.</p>
      <ul>
        <li><strong>Seating Option Requested:</strong> ${escapeHtml(spaceDisplay)}</li>
        <li><strong>Date &amp; Time:</strong> ${escapeHtml(data.eventDate)} at ${escapeHtml(data.eventTime)}</li>
        <li><strong>Guest Count:</strong> ${data.guestCount} Guests</li>
        <li><strong>Occasion:</strong> ${escapeHtml(data.eventType)}</li>
      </ul>
      <p>We will confirm group table availability and tailor menu options with you shortly.</p>
    `,
  });

  const staffHtml = wrapEmailLayout({
    theme: "kitchen",
    eyebrow: "New Group Dining Request",
    heading: `${data.referenceId} • ${spaceDisplay}`,
    bodyHtml: `
      <ul>
        <li><strong>Contact:</strong> ${escapeHtml(data.name)} (${escapeHtml(data.company || "Individual")}) — ${escapeHtml(data.phone)} / ${escapeHtml(data.email)}</li>
        <li><strong>Seating Option:</strong> ${escapeHtml(spaceDisplay)} (${data.guestCount} guests)</li>
        <li><strong>Date &amp; Time:</strong> ${escapeHtml(data.eventDate)} at ${escapeHtml(data.eventTime)}</li>
        <li><strong>Occasion:</strong> ${escapeHtml(data.eventType)}</li>
        <li><strong>Menu Preference:</strong> ${escapeHtml(data.menuPreference || "Not specified")}</li>
        <li><strong>Notes:</strong> ${escapeHtml(data.additionalNotes || "None")}</li>
      </ul>
    `,
  });

  const [customer, staff] = await Promise.all([
    safeSend({
      to: data.email,
      subject: `${data.referenceId} — Group Dining Request Received`,
      html: customerHtml,
      replyTo: restaurantInfo.email,
    }),
    safeSend({
      to: getStaffInbox(),
      subject: `[Group Event] ${data.referenceId} • ${spaceDisplay} (${data.eventDate})`,
      html: staffHtml,
      replyTo: data.email,
    }),
  ]);

  return { customer, staff };
}

