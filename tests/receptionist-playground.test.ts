import test from 'node:test';
import assert from 'node:assert/strict';

import { buildReceptionistReply } from '../server/receptionist';

test('returns a warm greeting for hello', () => {
  const result = buildReceptionistReply({
    message: 'hello',
    simulateAfterHours: false,
    org: {
      name: 'Riverside Hotel',
      description: 'Boutique hotel',
      services: 'Rooms, parking, breakfast',
      policies: 'We accept cards and cash.',
      opening_hours: [
        { day: 0, open: true, from: '09:00', to: '18:00' },
        { day: 1, open: true, from: '09:00', to: '18:00' },
        { day: 2, open: true, from: '09:00', to: '18:00' },
        { day: 3, open: true, from: '09:00', to: '18:00' },
        { day: 4, open: true, from: '09:00', to: '18:00' },
        { day: 5, open: true, from: '09:00', to: '18:00' },
        { day: 6, open: true, from: '09:00', to: '18:00' },
      ],
      timezone: 'UTC',
    },
    rec: {
      name: 'Rina',
      greeting_message: 'Hello, thanks for calling. How can I help you today?',
      after_hours_enabled: true,
      after_hours_greeting: 'Thank you for calling after hours. We will return your message tomorrow.',
      after_hours_behavior: 'record_message',
    },
    kbEntries: [],
  });

  assert.match(result.response, /hello|How can I help/i);
  assert.equal(result.matched_source, 'Daytime Greeting');
});

test('handles payment and staff transfer prompts with realistic business responses', () => {
  const payment = buildReceptionistReply({
    message: 'Do you accept credit cards?',
    simulateAfterHours: false,
    org: {
      name: 'Riverside Hotel',
      description: 'Boutique hotel',
      services: 'Rooms, parking, breakfast',
      policies: 'We accept Visa, Mastercard, and cash for stays and meals.',
      opening_hours: [
        { day: 0, open: false, from: '09:00', to: '18:00' },
        { day: 1, open: true, from: '09:00', to: '18:00' },
        { day: 2, open: true, from: '09:00', to: '18:00' },
        { day: 3, open: true, from: '09:00', to: '18:00' },
        { day: 4, open: true, from: '09:00', to: '18:00' },
        { day: 5, open: true, from: '09:00', to: '18:00' },
        { day: 6, open: true, from: '09:00', to: '18:00' },
      ],
      timezone: 'UTC',
    },
    rec: {
      name: 'Rina',
      greeting_message: 'Hello, thanks for calling. How can I help you today?',
      after_hours_enabled: true,
      after_hours_greeting: 'Thank you for calling after hours. We will return your message tomorrow.',
      after_hours_behavior: 'record_message',
    },
    kbEntries: [],
  });

  assert.match(payment.response, /Visa|Mastercard|credit/i);

  const transfer = buildReceptionistReply({
    message: 'Can I speak to a staff member?',
    simulateAfterHours: false,
    org: {
      name: 'Riverside Hotel',
      description: 'Boutique hotel',
      services: 'Rooms, parking, breakfast',
      policies: 'We accept Visa, Mastercard, and cash for stays and meals.',
      opening_hours: [
        { day: 0, open: false, from: '09:00', to: '18:00' },
        { day: 1, open: true, from: '09:00', to: '18:00' },
        { day: 2, open: true, from: '09:00', to: '18:00' },
        { day: 3, open: true, from: '09:00', to: '18:00' },
        { day: 4, open: true, from: '09:00', to: '18:00' },
        { day: 5, open: true, from: '09:00', to: '18:00' },
        { day: 6, open: true, from: '09:00', to: '18:00' },
      ],
      timezone: 'UTC',
    },
    rec: {
      name: 'Rina',
      greeting_message: 'Hello, thanks for calling. How can I help you today?',
      after_hours_enabled: true,
      after_hours_greeting: 'Thank you for calling after hours. We will return your message tomorrow.',
      after_hours_behavior: 'record_message',
    },
    kbEntries: [],
  });

  assert.match(transfer.response, /staff|team|transfer/i);
});

test('prioritizes hotel room availability over generic knowledge entries', () => {
  const result = buildReceptionistReply({
    message: 'Any available rooms?',
    simulateAfterHours: false,
    org: {
      name: 'Riverside Hotel',
      business_type: 'hotel',
      description: 'Boutique hotel',
      services: 'Standard king, double queen, suite, parking',
      policies: 'We accept cards and require check-in at 3 PM.',
      opening_hours: [
        { day: 0, open: true, from: '09:00', to: '18:00' },
        { day: 1, open: true, from: '09:00', to: '18:00' },
        { day: 2, open: true, from: '09:00', to: '18:00' },
        { day: 3, open: true, from: '09:00', to: '18:00' },
        { day: 4, open: true, from: '09:00', to: '18:00' },
        { day: 5, open: true, from: '09:00', to: '18:00' },
        { day: 6, open: true, from: '09:00', to: '18:00' },
      ],
      timezone: 'UTC',
    },
    rec: {
      name: 'Rina',
      greeting_message: 'Hello, thanks for calling. How can I help you today?',
      after_hours_enabled: true,
      after_hours_greeting: 'Thank you for calling after hours. Please leave a message.',
      after_hours_behavior: 'record_message',
    },
    kbEntries: [{ id: '1', title: 'Rooms available', content: 'Rooms available during business hours.', category: 'Hours' }],
  });

  assert.match(result.response, /room availability|check-in date|front desk|room/i);
  assert.equal(result.matched_source, 'Room Availability');
});

test('handles restaurant reservations and apartment availability with business-specific replies', () => {
  const restaurant = buildReceptionistReply({
    message: 'Can I reserve a table for tonight?',
    simulateAfterHours: false,
    org: {
      name: 'The Harbor Grill',
      business_type: 'restaurant',
      description: 'Neighborhood restaurant',
      services: 'Dinner reservations, takeout, catering',
      policies: 'We hold tables for 15 minutes and require a card for large groups.',
      opening_hours: [
        { day: 0, open: true, from: '17:00', to: '22:00' },
        { day: 1, open: true, from: '17:00', to: '22:00' },
        { day: 2, open: true, from: '17:00', to: '22:00' },
        { day: 3, open: true, from: '17:00', to: '22:00' },
        { day: 4, open: true, from: '17:00', to: '22:00' },
        { day: 5, open: true, from: '17:00', to: '23:00' },
        { day: 6, open: true, from: '17:00', to: '23:00' },
      ],
      timezone: 'UTC',
    },
    rec: {
      name: 'Rina',
      greeting_message: 'Hello, thanks for calling. How can I help you today?',
      after_hours_enabled: true,
      after_hours_greeting: 'Thank you for calling after hours. Please leave your reservation request and we will follow up.',
      after_hours_behavior: 'record_message',
    },
    kbEntries: [],
  });

  assert.match(restaurant.response, /reservation|table|book/i);

  const apartment = buildReceptionistReply({
    message: 'Do you have an apartment available?',
    simulateAfterHours: false,
    org: {
      name: 'Oak Ridge Homes',
      business_type: 'apartment',
      description: 'Apartment rentals',
      services: 'Studio, one-bedroom, two-bedroom apartments',
      policies: 'Availability changes by unit and move-in date.',
      opening_hours: [
        { day: 0, open: false, from: '09:00', to: '17:00' },
        { day: 1, open: true, from: '09:00', to: '17:00' },
        { day: 2, open: true, from: '09:00', to: '17:00' },
        { day: 3, open: true, from: '09:00', to: '17:00' },
        { day: 4, open: true, from: '09:00', to: '17:00' },
        { day: 5, open: true, from: '09:00', to: '17:00' },
        { day: 6, open: false, from: '09:00', to: '13:00' },
      ],
      timezone: 'UTC',
    },
    rec: {
      name: 'Rina',
      greeting_message: 'Hello, thanks for calling. How can I help you today?',
      after_hours_enabled: true,
      after_hours_greeting: 'Thank you for calling after hours. Please leave your inquiry and we will follow up.',
      after_hours_behavior: 'record_message',
    },
    kbEntries: [],
  });

  assert.match(apartment.response, /apartment|availability|move-in|unit/i);
});

test('stages hotel booking questions in a more realistic conversation flow', () => {
  const initial = buildReceptionistReply({
    message: 'I want to book a room',
    simulateAfterHours: false,
    org: {
      name: 'Riverside Hotel',
      business_type: 'hotel',
      description: 'Boutique hotel',
      services: 'Standard king, double queen, suite, parking',
      policies: 'We accept cards and require check-in at 3 PM.',
      opening_hours: [
        { day: 0, open: true, from: '09:00', to: '18:00' },
        { day: 1, open: true, from: '09:00', to: '18:00' },
        { day: 2, open: true, from: '09:00', to: '18:00' },
        { day: 3, open: true, from: '09:00', to: '18:00' },
        { day: 4, open: true, from: '09:00', to: '18:00' },
        { day: 5, open: true, from: '09:00', to: '18:00' },
        { day: 6, open: true, from: '09:00', to: '18:00' },
      ],
      timezone: 'UTC',
    },
    rec: {
      name: 'Rina',
      greeting_message: 'Hello, thanks for calling. How can I help you today?',
      after_hours_enabled: true,
      after_hours_greeting: 'Thank you for calling after hours. Please leave a message.',
      after_hours_behavior: 'record_message',
    },
    kbEntries: [],
  });

  assert.match(initial.response, /dates|room type|king|queen|suite/i);

  const second = buildReceptionistReply({
    message: 'Friday to Sunday',
    simulateAfterHours: false,
    org: {
      name: 'Riverside Hotel',
      business_type: 'hotel',
      description: 'Boutique hotel',
      services: 'Standard king, double queen, suite, parking',
      policies: 'We accept cards and require check-in at 3 PM.',
      opening_hours: [
        { day: 0, open: true, from: '09:00', to: '18:00' },
        { day: 1, open: true, from: '09:00', to: '18:00' },
        { day: 2, open: true, from: '09:00', to: '18:00' },
        { day: 3, open: true, from: '09:00', to: '18:00' },
        { day: 4, open: true, from: '09:00', to: '18:00' },
        { day: 5, open: true, from: '09:00', to: '18:00' },
        { day: 6, open: true, from: '09:00', to: '18:00' },
      ],
      timezone: 'UTC',
    },
    rec: {
      name: 'Rina',
      greeting_message: 'Hello, thanks for calling. How can I help you today?',
      after_hours_enabled: true,
      after_hours_greeting: 'Thank you for calling after hours. Please leave a message.',
      after_hours_behavior: 'record_message',
    },
    kbEntries: [],
    conversationContext: { booking_stage: 'collecting_dates' },
  });

  assert.match(second.response, /room type|guests|staying/i);
});

test('handles emergency after-hours calls and follow-up suggestions', () => {
  const emergency = buildReceptionistReply({
    message: 'This is an emergency, my guest is locked out.',
    simulateAfterHours: true,
    org: {
      name: 'Riverside Hotel',
      business_type: 'hotel',
      description: 'Boutique hotel',
      services: 'Rooms, parking, breakfast',
      policies: 'Please call local emergency services for any immediate danger.',
      opening_hours: [
        { day: 0, open: false, from: '09:00', to: '18:00' },
        { day: 1, open: true, from: '09:00', to: '18:00' },
        { day: 2, open: true, from: '09:00', to: '18:00' },
        { day: 3, open: true, from: '09:00', to: '18:00' },
        { day: 4, open: true, from: '09:00', to: '18:00' },
        { day: 5, open: true, from: '09:00', to: '18:00' },
        { day: 6, open: true, from: '09:00', to: '18:00' },
      ],
      timezone: 'UTC',
    },
    rec: {
      name: 'Rina',
      greeting_message: 'Hello, thanks for calling. How can I help you today?',
      after_hours_enabled: true,
      after_hours_greeting: 'Thank you for calling after hours. Leave a message and the team will follow up.',
      after_hours_behavior: 'emergency_only',
    },
    kbEntries: [],
  });

  assert.match(emergency.response, /emergency|call 911|safety/i);

  const followUp = buildReceptionistReply({
    message: 'What about a king room?',
    simulateAfterHours: false,
    org: {
      name: 'Riverside Hotel',
      business_type: 'hotel',
      description: 'Boutique hotel',
      services: 'Standard king, double queen, suite, parking',
      policies: 'Room availability depends on the dates and occupancy.',
      opening_hours: [
        { day: 0, open: true, from: '09:00', to: '18:00' },
        { day: 1, open: true, from: '09:00', to: '18:00' },
        { day: 2, open: true, from: '09:00', to: '18:00' },
        { day: 3, open: true, from: '09:00', to: '18:00' },
        { day: 4, open: true, from: '09:00', to: '18:00' },
        { day: 5, open: true, from: '09:00', to: '18:00' },
        { day: 6, open: true, from: '09:00', to: '18:00' },
      ],
      timezone: 'UTC',
    },
    rec: {
      name: 'Rina',
      greeting_message: 'Hello, thanks for calling. How can I help you today?',
      after_hours_enabled: true,
      after_hours_greeting: 'Thank you for calling after hours. Leave a message and the team will follow up.',
      after_hours_behavior: 'record_message',
    },
    kbEntries: [],
    conversationContext: { last_topic: 'room availability' },
  });

  assert.match(followUp.response, /room|availability|check-in|dates/i);
});
