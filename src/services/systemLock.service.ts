import prisma from '@/../prisma/client.js';
import type { SystemLockStatus } from '@/models/systemLock.model.js';

export const DEFAULT_LOCK_MESSAGE =
  'Akses aplikasi ini sedang dinonaktifkan sementara karena pelunasan pembayaran belum diterima. ' +
  'Silakan hubungi developer untuk informasi lebih lanjut.';

class SystemLockService {
  static async getStatus(): Promise<SystemLockStatus> {
    const row = await prisma.systemLock.upsert({
      where: { id: 'singleton' },
      update: {},
      create: { id: 'singleton' },
    });
    return { locked: row.locked, message: row.message, lockedAt: row.lockedAt };
  }

  static async setStatus(locked: boolean, message?: string): Promise<SystemLockStatus> {
    const row = await prisma.systemLock.upsert({
      where: { id: 'singleton' },
      update: {
        locked,
        message: message ?? (locked ? DEFAULT_LOCK_MESSAGE : null),
        lockedAt: locked ? new Date() : null,
      },
      create: {
        id: 'singleton',
        locked,
        message: message ?? (locked ? DEFAULT_LOCK_MESSAGE : null),
        lockedAt: locked ? new Date() : null,
      },
    });
    return { locked: row.locked, message: row.message, lockedAt: row.lockedAt };
  }
}

export default SystemLockService;
