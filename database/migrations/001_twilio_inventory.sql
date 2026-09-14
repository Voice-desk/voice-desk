BEGIN;

ALTER TABLE phone_numbers
  ADD COLUMN IF NOT EXISTS twilio_phone_number_sid varchar(34);

ALTER TABLE phone_numbers
  ALTER COLUMN vapi_phone_number_id DROP NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS phone_numbers_twilio_sid_key
  ON phone_numbers (twilio_phone_number_sid);

CREATE INDEX IF NOT EXISTS phone_numbers_org_idx
  ON phone_numbers (organization_id, created_at DESC);

ALTER TABLE receptionists
  ALTER COLUMN voice_id SET DEFAULT 'Elliot';

COMMIT;
