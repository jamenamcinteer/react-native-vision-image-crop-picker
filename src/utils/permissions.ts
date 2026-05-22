import { createNotImplementedError } from './errors';

export async function requestCameraPermission(): Promise<void> {
  throw createNotImplementedError('requestCameraPermission');
}
