import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { jwt } from 'better-auth/plugins';
import { nextCookies } from 'better-auth/next-js';
import { MongoClient } from 'mongodb';

const client = globalThis._mongoClient || (globalThis._mongoClient = new MongoClient(process.env.MONGODB_URI));
const db = client.db('krishihaat');

export const auth = betterAuth({
  database: mongodbAdapter(db),
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: [process.env.BETTER_AUTH_URL],
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },
  user: {
    additionalFields: {
      role: { type: 'string', defaultValue: 'user', input: true },
      phone: { type: 'string', required: false },
      district: { type: 'string', required: false },
      address: { type: 'string', required: false },
      farmName: { type: 'string', required: false },
      isVerified: { type: 'boolean', defaultValue: false, input: false },
    },
  },
  databaseHooks: {
    user: {
      create: {
        // user ba operator chara kichu hole 'user'. isVerified shobsomoy false
        before: async (user) => ({
          data: { ...user, role: user.role === 'operator' ? 'operator' : 'user', isVerified: false },
        }),
      },
      update: {
        // profile update e role ar isVerified kokhono badlano jabe na
        before: async (data) => {
          const { role, isVerified, ...safe } = data;
          return { data: safe };
        },
      },
    },
  },
  plugins: [
    jwt({ jwt: { expirationTime: '1h', definePayload: ({ user }) => ({ email: user.email }) } }),
    nextCookies(),
  ],
});