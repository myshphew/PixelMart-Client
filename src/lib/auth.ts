import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { ACCOUNT_BLOCKED, INVALID_SIGN_UP } from "./auth-errors";
import { registerSchema } from "./auth-schemas";
import { db, mongoClient } from "./db";

const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } = process.env;

/** Without keys, the login pages leave the Google button out. */
export const isGoogleReady = Boolean(GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET);

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: mongodbAdapter(db, { client: mongoClient }),
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
  socialProviders:
    GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET
      ? {
          google: {
            clientId: GOOGLE_CLIENT_ID,
            clientSecret: GOOGLE_CLIENT_SECRET,
          },
        }
      : {},
  user: {
    modelName: "users",
    additionalFields: {
      // `input: false` stops people from choosing their own role or status.
      role: { type: "string", defaultValue: "buyer", input: false },
      status: { type: "string", defaultValue: "active", input: false },
      phone: { type: "string", required: false },
      bio: { type: "string", required: false },
    },
  },
  hooks: {
    // Better Auth only checks the password's length, so check the rest here.
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;
      if (!registerSchema.safeParse(ctx.body).success) {
        throw new APIError("BAD_REQUEST", {
          code: INVALID_SIGN_UP,
          message: "Invalid sign-up details",
        });
      }
    }),
  },
  databaseHooks: {
    session: {
      create: {
        before: async (session, ctx) => {
          const user = await ctx?.context.internalAdapter.findUserById(
            session.userId,
          );
          if (user && "status" in user && user.status === "blocked") {
            throw new APIError("FORBIDDEN", {
              code: ACCOUNT_BLOCKED,
              message: "Account blocked",
            });
          }
        },
      },
    },
  },
  plugins: [
    // Express verifies this token. It carries no more than Express needs.
    jwt({
      jwt: {
        definePayload: ({ user }) => ({ email: user.email, role: user.role }),
      },
    }),
    nextCookies(), // Must stay last.
  ],
});
