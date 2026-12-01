import httpStatusCode from 'http-status-codes';
import type { Context } from 'hono';
import { catchAsync } from '@/utils/catchAsync.js';
import { SystemLockService } from '@/services/index.js';
import type { SetLockBody } from '@/validations/systemLock.validation.js';

class SystemLockController {
  static getStatus = catchAsync(async (c: Context) => {
    const data = await SystemLockService.getStatus();
    c.header('Cache-Control', 'no-store');
    return c.json({ status: httpStatusCode.OK, data });
  });

  static setStatus = catchAsync(async (c: Context) => {
    const body = c.get('parsedJson') as SetLockBody;
    const data = await SystemLockService.setStatus(body.locked, body.message);
    c.header('Cache-Control', 'no-store');
    return c.json({ status: httpStatusCode.OK, message: data.locked ? 'Aplikasi dikunci' : 'Aplikasi dibuka kembali', data });
  });
}

export default SystemLockController;
