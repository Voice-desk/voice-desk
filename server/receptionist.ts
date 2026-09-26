export type OrgSummary = {
  name: string;
  business_type?: string;
  description: string;
  services: string;
  policies: string;
  opening_hours: Array<{ day: number; open: boolean; from: string; to: string }>;
  timezone: string;
};

export type RecSummary = {
  name: string;
  greeting_message: string;
  after_hours_enabled: boolean;
  after_hours_greeting: string;
  after_hours_behavior: string;
};

export type KnowledgeEntry = {
  id: string;
  title: string;
  content: string;
  category: string;
};

export type BuildReplyArgs = {
  message: string;
  simulateAfterHours?: boolean;
  org: OrgSummary;
  rec: RecSummary;
  kbEntries: KnowledgeEntry[];
};

export function buildReceptionistReply({ message, simulateAfterHours, org, rec, kbEntries }: BuildReplyArgs) {
  const userMsg = message.trim();
  const lowerMsg = userMsg.toLowerCase();
  const isNight = simulateAfterHours ?? (rec.after_hours_enabled && !isWithinHours(org.opening_hours, org.timezone));
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const formatHours = () => org.opening_hours
    .map(entry => `${dayNames[entry.day]}: ${entry.open ? `${entry.from}-${entry.to}` : "Closed"}`)
    .join(", ");

  const greeting = isNight && rec.after_hours_enabled ? rec.after_hours_greeting : rec.greeting_message;

  if (!userMsg) {
    return { response: "I’m here to help. What would you like to know?", is_after_hours: isNight, unanswered: true };
  }

  if (/^(hi|hello|hey|good morning|good afternoon|good evening|greetings)$/.test(lowerMsg) || (/^(hi|hello|hey)/.test(lowerMsg) && userMsg.split(/\s+/).length <= 4)) {
    return {
      response: greeting,
      is_after_hours: isNight,
      matched_source: isNight ? "After-Hours Greeting" : "Daytime Greeting",
    };
  }

  for (const entry of kbEntries) {
    const titleWords = entry.title.toLowerCase().split(/\s+/).filter(word => word.length > 3);
    const matchesTitle = titleWords.some(word => lowerMsg.includes(word));
    if (matchesTitle || lowerMsg.includes(entry.title.toLowerCase())) {
      return {
        response: `Based on our ${entry.category} knowledge: ${entry.content}`,
        is_after_hours: isNight,
        matched_kb: entry.title,
        category: entry.category,
      };
    }
  }

  if (/hour|open|close|schedule|business hours|when are you|when do you open|what time/.test(lowerMsg)) {
    return {
      response: `Our hours are: ${formatHours()}.`,
      is_after_hours: isNight,
      matched_source: "Business Hours Profile",
    };
  }

  if (/credit card|card|visa|mastercard|payment|pay|cash|debit|wallet/.test(lowerMsg)) {
    const cardAnswer = org.policies && /card|visa|mastercard|credit|debit|cash/i.test(org.policies)
      ? org.policies
      : "We accept major credit cards and cash for most services.";
    return {
      response: cardAnswer,
      is_after_hours: isNight,
      matched_source: "Payment Policy",
    };
  }

  if (/(room|suite|availability|available room|vacancy|hotel room|book a room|book room|room available)/.test(lowerMsg)) {
    const hotelAvailability = org.business_type === "hotel"
      ? "I can help with room availability. Please share your check-in date, check-out date, and room type, and I’ll guide you from there or connect you with the front desk."
      : "I can help with availability and booking details. Please share the date and room or service you need, and I’ll guide you from there.";
    return {
      response: hotelAvailability,
      is_after_hours: isNight,
      matched_source: org.business_type === "hotel" ? "Room Availability" : "Booking Availability",
    };
  }

  if (/staff|team member|operator|speak to|transfer|talk to|human|someone/.test(lowerMsg)) {
    const transferReply = isNight && rec.after_hours_enabled
      ? "Our office is currently closed, but I can take a message and a team member will follow up as soon as we reopen."
      : "I can connect you with our team or take a message while they respond.";
    return {
      response: transferReply,
      is_after_hours: isNight,
      matched_source: "Staff Handoff",
    };
  }

  if (/service|price|cost|rate|fee|booking|appointment|available|offer/.test(lowerMsg) && org.services) {
    return {
      response: `Here are our services: ${org.services}`,
      is_after_hours: isNight,
      matched_source: "Services & Prices",
    };
  }

  if (/policy|cancel|refund|rule|arrival|pet|parking|check in|check out/.test(lowerMsg) && org.policies) {
    return {
      response: `Our business policy is: ${org.policies}`,
      is_after_hours: isNight,
      matched_source: "Business Policies",
    };
  }

  const fallback = isNight && rec.after_hours_enabled
    ? "I do not have that detail in our business knowledge right now. Since we are closed, I can record your message and our team will follow up as soon as possible."
    : "I do not have that detail in our business knowledge right now. I can help with hours, services, policies, or pass your request to the team.";

  return {
    response: fallback,
    is_after_hours: isNight,
    unanswered: true,
    suggested_topic: userMsg,
  };
}

export function isWithinHours(hours: Array<{ day: number; open: boolean; from: string; to: string }>, timezone: string, at = new Date()): boolean {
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
