import { timingSafeEqual } from 'node:crypto';
import httpStatusCode from 'http-status-codes';
import { HTTPException } from 'hono/http-exception';
import type { ContentfulStatusCode } from 'hono/utils/http-status';
import type { MiddlewareHandler } from 'hono';
import { config } from '@/config/config.js';
import { logger } from '@/config/logger.js';

export const systemLockGuard = (): MiddlewareHandler => {
  return async (c, next) => {
    const provided = c.req.header('x-system-key') ?? '';
    const expected = config.systemLockSecret;

    const a = Buffer.from(provided);
    const b = Buffer.from(expected);
    const match = a.length === b.length && timingSafeEqual(a, b);

    if (!provided || !match) {
      logger.warn('[system-lock] secret TIDAK cocok — request MENCAPAI route ini', {
        providedLength: provided.length,
        expectedLength: expected.length,
      });
      throw new HTTPException(httpStatusCode.NOT_FOUND as ContentfulStatusCode, {
        message: 'Route not found',
      });
    }
    logger.info('[system-lock] secret cocok — akses diterima');
    await next();
  };
};
