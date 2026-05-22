import type { OpenCameraOptions, VisionImageAsset } from '../types';
import { createProviderMissingError } from '../utils/errors';

export async function openCamera(
  _options: OpenCameraOptions = {}
): Promise<VisionImageAsset> {
  throw createProviderMissingError();
}
