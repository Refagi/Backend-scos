export interface SystemLockStatus {
  locked: boolean;
  message: string | null;
  lockedAt: Date | null;
}
