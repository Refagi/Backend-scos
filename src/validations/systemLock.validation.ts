import { z } from 'zod';

export const setLockSchema = z.object({
  locked: z.boolean(),
  message: z.string().trim().min(1).max(500).optional(),
});
export type SetLockBody = z.infer<typeof setLockSchema>;
