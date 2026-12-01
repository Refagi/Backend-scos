import { timingSafeEqual } from 'node:crypto';
import httpStatusCode from 'http-status-codes';
import { HTTPException } from 'hono/http-exception';
import type { ContentfulStatusCode } from 'hono/utils/http-status';
import type { MiddlewareHandler } from 'hono';
import { config } from '@/config/config.js';

export const systemLockGuard = (): MiddlewareHandler => {
  return async (c, next) => {
    const provided = c.req.header('x-system-key') ?? '';
    const expected = config.systemLockSecret;

    const a = Buffer.from(provided);
    const b = Buffer.from(expected);
    const match = a.length === b.length && timingSafeEqual(a, b);

    if (!provided || !match) {
      throw new HTTPException(httpStatusCode.StatusCodes.NOT_FOUND as ContentfulStatusCode, {
        message: 'Route not found',
      });
    }
    await next();
  };
};
