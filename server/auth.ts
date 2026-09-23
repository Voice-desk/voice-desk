import "server-only";
import { betterAuth } from "better-auth";
import { pool, transaction } from "./db";
import { sendAccountEmail } from "./email";

function slugify(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 72) || "workspace";
}

const hasValidResendKey = Boolean(
  process.env.RESEND_API_KEY &&
  !process.env.RESEND_API_KEY.includes("replace") &&
  process.env.RESEND_API_KEY.startsWith("re_")
);

export const auth = betterAuth({
  appName: "Ringlya",
  database: pool,
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
    requireEmailVerification: hasValidResendKey,
    sendResetPassword: async ({ user, url }) => sendAccountEmail({
      to: user.email, subject: "Reset your Ringlya password", heading: "Reset your password",
      message: "Use the secure link below to choose a new password.", action: "Reset password", url,
    }),
  },
  emailVerification: {
    sendOnSignUp: hasValidResendKey,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }) => sendAccountEmail({
      to: user.email, subject: "Verify your Ringlya email", heading: "Verify your email",
      message: "Confirm this email address to finish securing your Ringlya account.", action: "Verify email", url,
    }),
  },
  user: {
    additionalFields: {
      businessName: { type: "string", required: true, input: true },
      role: { type: "string", required: true, input: false, defaultValue: "owner" },
    },
  },
  advanced: {
    database: {
      generateId: "uuid",
      validateSchema: process.env.NEXT_PHASE !== "phase-production-build",
    },
    cookiePrefix: "ringlya",
  },
  trustedOrigins: [process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"],
  rateLimit: { enabled: true, window: 60, max: 100 },
  databaseHooks: {
    user: {
      create: {
        after: async user => {
          const businessName = typeof user.businessName === "string" ? user.businessName.trim() : `${user.name}'s business`;
          const slug = `${slugify(businessName)}-${user.id.slice(0, 8)}`;
          await transaction(async client => {
            const organization = await client.query<{ id: string }>(
              `INSERT INTO organizations (name, slug, contact_email)
               VALUES ($1, $2, $3)
               ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name
               RETURNING id`,
              [businessName, slug, user.email],
            );
            const organizationId = organization.rows[0].id;
            await client.query(
              `INSERT INTO memberships (organization_id, user_id, role)
               VALUES ($1, $2, 'owner') ON CONFLICT DO NOTHING`,
              [organizationId, user.id],
            );
            await client.query(
              `INSERT INTO receptionists (organization_id)
               VALUES ($1) ON CONFLICT (organization_id) DO NOTHING`,
              [organizationId],
            );
          });
        },
      },
    },
  },
});

export type AuthSession = typeof auth.$Infer.Session;
