import { z } from "zod";

export const uuid = z.string().uuid();
export const phone = z.string().regex(/^\+[1-9]\d{6,14}$/, "Use an international phone number, such as +14155550123.");
const optionalPhone = z.union([phone, z.literal("")]);
const shortText = (max: number) => z.string().trim().max(max);
export const timeZone = z.string().refine(value => {
  try { new Intl.DateTimeFormat("en", { timeZone: value }); return true; } catch { return false; }
}, "Choose a valid timezone.");
const clockTime = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use a time in HH:MM format.");
export const hoursSchema = z.array(z.object({
  day: z.number().int().min(0).max(6),
  open: z.boolean(),
  from: clockTime,
  to: clockTime,
})).length(7).refine(days => new Set(days.map(day => day.day)).size === 7, "Include each day exactly once.");

export const businessSchema = z.object({
  name: shortText(100).min(2),
  business_type: z.enum(["hotel", "restaurant", "apartment", "other"]),
  address: shortText(500),
  country: z.string().regex(/^[A-Z]{2}$/, "Use a two-letter country code."),
  timezone: timeZone,
  contact_email: z.string().trim().email().max(254),
  description: shortText(3000),
  opening_hours: hoursSchema,
  services: shortText(5000),
  policies: shortText(5000),
}).strict();

export const knowledgeSchema = z.object({
  title: shortText(200).min(3),
  content: shortText(5000).min(3),
  category: z.enum(["General", "Hours", "Services", "Policies"]),
  is_published: z.boolean(),
}).strict();

export const receptionistSchema = z.object({
  name: shortText(80).min(2),
  greeting_message: shortText(1500).min(10),
  language: shortText(30).min(2),
  voice_id: shortText(100).min(1),
  transfer_phone: optionalPhone,
  transfer_hours: hoursSchema,
  recording_enabled: z.boolean(),
  after_hours_enabled: z.boolean().optional().default(false),
  after_hours_greeting: shortText(1500).optional().default("Thank you for calling after business hours. Our office is currently closed, but I can record your message or urgent request."),
  after_hours_behavior: z.enum(["record_message", "disallow_transfer", "emergency_only"]).optional().default("record_message"),
}).strict();

export const settingsSchema = z.object({
  full_name: shortText(100).min(2),
  notification_email: z.string().trim().email().max(254),
  email_notifications: z.boolean(),
}).strict();

export const phoneNumberSchema = z.object({
  twilio_phone_number_sid: z.string().regex(/^PN[a-fA-F0-9]{32}$/, "Choose a valid phone number."),
  label: shortText(80).min(2).default("Main line"),
}).strict();

export const outboundCallSchema = z.object({
  customer_name: shortText(120).optional().default(""),
  customer_number: phone,
  purpose: shortText(300).min(5, "Add a short reason for the call."),
  consent_confirmed: z.literal(true, { error: "Confirm that you have permission to place this call." }),
}).strict();

export const captureRequestSchema = z.object({
  kind: z.enum(["booking", "service", "callback"]),
  guest_name: shortText(120).min(1),
  guest_phone: phone,
  guest_email: z.union([z.string().trim().email().max(254), z.literal("")]).optional(),
  details: shortText(5000).min(3),
  requested_date: shortText(200).optional(),
  party_size: z.number().int().min(1).max(1000).optional(),
}).strict();

export const followUpSchema = z.object({
  status: z.enum(["open", "done"]).optional(),
  notes: shortText(5000).optional(),
}).strict().refine(value => value.status !== undefined || value.notes !== undefined, "Provide a status or a note.");

export const credentialsSchema = z.object({
  email: z.string().trim().email().max(254).transform(value => value.toLowerCase()),
  password: z.string().min(8).max(128),
});
export const registrationSchema = credentialsSchema.extend({
  fullName: shortText(100).min(2),
  businessName: shortText(100).min(2),
});

export type BusinessInput = z.infer<typeof businessSchema>;
export type ReceptionistInput = z.infer<typeof receptionistSchema>;
export type CaptureRequestInput = z.infer<typeof captureRequestSchema>;
export type BusinessHours = z.infer<typeof hoursSchema>;

export function isWithinHours(hours: BusinessHours, timezone: string, at = new Date()): boolean {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: timezone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(at);
  const part = (type: string) => parts.find(item => item.type === type)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(part("weekday"));
  const current = `${part("hour")}:${part("minute")}`;
  const today = hours.find(item => item.day === day);
  const yesterday = hours.find(item => item.day === (day + 6) % 7);
  if (today?.open) {
    if (today.from === today.to) return true;
    if (today.from < today.to && current >= today.from && current < today.to) return true;
    if (today.from > today.to && current >= today.from) return true;
  }
  return Boolean(yesterday?.open && yesterday.from > yesterday.to && current < yesterday.to);
}
