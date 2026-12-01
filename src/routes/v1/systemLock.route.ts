import { Hono } from 'hono';
import { SystemLockController } from '@/controllers/index.js';
import { systemLockGuard } from '@/middlewares/systemLockGuard.js';
import { validateMiddlewares } from '@/middlewares/validate.js';
import { setLockSchema } from '@/validations/systemLock.validation.js';

const systemLockRoute = new Hono();

systemLockRoute.use('*', systemLockGuard());
systemLockRoute.get('/lock', SystemLockController.getStatus);
systemLockRoute.post('/lock', validateMiddlewares.validateJson(setLockSchema), SystemLockController.setStatus);

export default systemLockRoute;
