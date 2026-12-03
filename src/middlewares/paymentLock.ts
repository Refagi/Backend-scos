import httpStatusCode from 'http-status-codes';
import type { MiddlewareHandler } from 'hono';
import { SystemLockService, DEFAULT_LOCK_MESSAGE } from '@/services/index.js';

/**
 * Kill-switch global. Dipasang SEBELUM semua route lain di app.ts.
 * Kalau terkunci: semua request (login, refresh, seluruh API) ditolak dengan
 * kode "PAYMENT_LOCKED" yang dikenali frontend untuk mengarahkan ke halaman
 * pemberitahuan pelunasan, apa pun role atau endpoint yang dituju.
 *
 * Dikecualikan:
 *  - /v1/system/*  → tempat developer membuka/mengunci (dilindungi secret-nya sendiri)
 *  - /v1/health    → agar monitoring uptime tidak ikut merah
 */
export const paymentLock = (): MiddlewareHandler => {
  return async (c, next) => {
    const path = c.req.path;
    if (path.startsWith('/v1/system/') || path === '/v1/health') {
      return next();
    }

    const status = await SystemLockService.getStatus();
    if (status.locked) {
      return c.json(
        {
          status: httpStatusCode.StatusCodes.LOCKED,
          code: 'PAYMENT_LOCKED',
          message: status.message ?? DEFAULT_LOCK_MESSAGE,
        },
        httpStatusCode.LOCKED,
      );
    }

    await next();
  };
};
