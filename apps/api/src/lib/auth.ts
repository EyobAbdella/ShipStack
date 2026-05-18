import 'dotenv/config';
import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
  adapter: new PrismaPg(process.env.DATABASE_URL ?? '', {
    schema: 'app',
  }),
});

export const auth = betterAuth({
  trustedOrigins: [
    process.env.BETTER_AUTH_URL,
    'http://localhost:*',
    'http://127.0.0.1:*',
  ].filter((origin): origin is string => Boolean(origin)),
  database: prismaAdapter(prisma, {
    provider: 'postgresql', // or "mysql", "sqlite", etc.
  }),
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    // github: {
    // 	clientId: process.env.GITHUB_CLIENT_ID as string,
    // 	clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    // },
  },
});
