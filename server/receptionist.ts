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
  conversationContext?: { last_topic?: string; last_business_type?: string; booking_stage?: string };
};

export function buildReceptionistReply({ message, simulateAfterHours, org, rec, kbEntries, conversationContext }: BuildReplyArgs) {
  const userMsg = message.trim();
  const lowerMsg = userMsg.toLowerCase();
  const isNight = simulateAfterHours ?? (rec.after_hours_enabled && !isWithinHours(org.opening_hours, org.timezone));
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const inferredTopic = /(room|suite|availability|hotel room|reservation|table|apartment|unit|lease|emergency|urgent|payment|credit card|hours)/.test(lowerMsg)
    ? lowerMsg
    : "";
  const lastTopic = (conversationContext?.last_topic ?? inferredTopic)?.toLowerCase() ?? "";
  const bookingStage = conversationContext?.booking_stage ?? "";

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

  if (/(emergency|urgent|danger|911|locked out|fire|medical|police|help now|active threat|safety)/.test(lowerMsg)) {
    const emergencyReply = rec.after_hours_behavior === "emergency_only" || isNight
      ? "For immediate danger or an active emergency, please call local emergency services now. If you are in the building and need immediate help, contact front desk staff or emergency response immediately."
      : "For immediate danger or an active emergency, please call local emergency services now and then contact the property team as soon as possible.";
    return {
      response: emergencyReply,
      is_after_hours: isNight,
      matched_source: "Emergency Handling",
    };
  }

  if ((org.business_type === "hotel" || org.business_type === "restaurant") && /(book|reserve|reservation|booking|want to book|i want to book|reserve a table|book a room|book room)/.test(lowerMsg)) {
    const bookingReply = org.business_type === "hotel"
      ? "I can help with that. What dates are you planning to stay, and which room type would you prefer—king, queen, or suite?"
      : "I can help with that reservation. What day and time are you looking for, and how many guests will be joining?";
    return {
      response: bookingReply,
      is_after_hours: isNight,
      matched_source: org.business_type === "hotel" ? "Booking Flow" : "Reservation Handling",
    };
  }

  if (bookingStage === "collecting_dates" && /(today|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday|next week|\d{1,2}\/\d{1,2}|\d{1,2}-\d{1,2})/.test(lowerMsg)) {
    return {
      response: org.business_type === "hotel"
        ? "Thanks—that helps. Which room type do you prefer, and how many guests will be staying?"
        : "Thanks—that helps. What time would you prefer for the reservation, and how many guests will be joining?",
      is_after_hours: isNight,
      matched_source: "Booking Details",
    };
  }

  if (bookingStage === "collecting_guests" && /(king|queen|suite|double|single|standard|party of|guest|guests|2 guests|3 guests|4 guests)/.test(lowerMsg)) {
    return {
      response: "Perfect. I’ve noted that request. I can either hold the request for follow-up or connect you with the front desk to confirm the final details.",
      is_after_hours: isNight,
      matched_source: "Reservation Confirmation",
    };
  }

  if (org.business_type === "restaurant" && /(reservation|reserve|table|book a table|book table|dinner|booking)/.test(lowerMsg)) {
    const reservationReply = "I can help with reservations. Please share your preferred date, time, and party size, and I’ll guide you through the next step or connect you with the team.";
    return {
      response: reservationReply,
      is_after_hours: isNight,
      matched_source: "Reservation Handling",
    };
  }

  if (org.business_type === "apartment" && /(apartment|unit|lease|availability|available|move-in|tenant|rent)/.test(lowerMsg)) {
    const apartmentReply = "I can help with current unit availability and move-in details. Please share the preferred move-in date, bedroom count, and location, and I’ll guide you through the next step.";
    return {
      response: apartmentReply,
      is_after_hours: isNight,
      matched_source: "Apartment Availability",
    };
  }

  if (lastTopic.includes("room availability") && /(king|queen|suite|double|single|room type|what about)/.test(lowerMsg)) {
    const roomTypeReply = org.services
      ? `I can help with room options. Available room types include: ${org.services}. Please share your check-in and check-out dates so I can narrow down the best available option.`
      : "I can help with room options. Please share your preferred dates and room type so I can narrow down the best available option.";
    return {
      response: roomTypeReply,
      is_after_hours: isNight,
      matched_source: "Room Type Follow-up",
    };
  }

  if (/(room|suite|availability|available room|vacancy|hotel room|book a room|book room|room available)/.test(lowerMsg)) {
    const hotelAvailability = org.business_type === "hotel"
      ? "I can help with room availability. Please share your check-in date, check-out date, and room type, and I’ll guide you from there or connect you with the front desk."
      : org.business_type === "restaurant"
        ? "I can help with reservations and table availability. Please share your date, time, and party size so I can guide you to the next step."
        : org.business_type === "apartment"
          ? "I can help with apartment availability and move-in timing. Please share the move-in date and preferred unit type so I can guide you to the next step."
          : "I can help with availability and booking details. Please share the date and room or service you need, and I’ll guide you from there.";
    return {
      response: hotelAvailability,
      is_after_hours: isNight,
      matched_source: org.business_type === "hotel" ? "Room Availability" : org.business_type === "restaurant" ? "Reservation Handling" : org.business_type === "apartment" ? "Apartment Availability" : "Booking Availability",
    };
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

  if (/(emergency|urgent|danger|911|locked out|fire|medical|police|help now|active threat|safety)/.test(lowerMsg)) {
    const emergencyReply = rec.after_hours_behavior === "emergency_only" || isNight
      ? "For immediate danger or an active emergency, please call local emergency services now. If you are in the building and need immediate help, contact front desk staff or emergency response immediately."
      : "For immediate danger or an active emergency, please call local emergency services now and then contact the property team as soon as possible.";
    return {
      response: emergencyReply,
      is_after_hours: isNight,
      matched_source: "Emergency Handling",
    };
  }

  if (lastTopic.includes("room availability") && /(king|queen|suite|double|single|room type|what about)/.test(lowerMsg)) {
    const roomTypeReply = org.services
      ? `I can help with room options. Available room types include: ${org.services}. Please share your check-in and check-out dates so I can narrow down the best available option.`
      : "I can help with room options. Please share your preferred dates and room type so I can narrow down the best available option.";
    return {
      response: roomTypeReply,
      is_after_hours: isNight,
      matched_source: "Room Type Follow-up",
    };
  }

  if (/(room|suite|availability|available room|vacancy|hotel room|book a room|book room|room available)/.test(lowerMsg)) {
    const hotelAvailability = org.business_type === "hotel"
      ? "I can help with room availability. Please share your check-in date, check-out date, and room type, and I’ll guide you from there or connect you with the front desk."
      : org.business_type === "restaurant"
        ? "I can help with reservations and table availability. Please share your date, time, and party size so I can guide you to the next step."
        : org.business_type === "apartment"
          ? "I can help with apartment availability and move-in timing. Please share the move-in date and preferred unit type so I can guide you to the next step."
          : "I can help with availability and booking details. Please share the date and room or service you need, and I’ll guide you from there.";
    return {
      response: hotelAvailability,
      is_after_hours: isNight,
      matched_source: org.business_type === "hotel" ? "Room Availability" : org.business_type === "restaurant" ? "Reservation Handling" : org.business_type === "apartment" ? "Apartment Availability" : "Booking Availability",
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
