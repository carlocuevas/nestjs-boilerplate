import { z } from 'zod';

export const envSchema = z.object({
  // APPLICATION
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),

  PORT: z.coerce.number().int().min(1).max(65535).default(3000),

  // CORS
  CORS_ORIGINS: z.string().default(''),

  // FEATURE FLAGS
  FEATURE_USER_REGISTRATION: z.stringbool().default(true),

  FEATURE_USER_DELETION: z.stringbool().default(false),

  FEATURE_TRANSACTIONS: z.stringbool().default(true),

  FEATURE_NOTIFICATIONS: z.stringbool().default(false),

  // DATABASE
  DATABASE_URL: z.string().optional(),
});

export type Env = z.infer<typeof envSchema>;
