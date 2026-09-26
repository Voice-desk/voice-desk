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
