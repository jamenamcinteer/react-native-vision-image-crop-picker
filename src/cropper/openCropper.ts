import type { OpenCropperOptions, VisionImageAsset } from '../types';
import { createNotImplementedError } from '../utils/errors';

export async function openCropper(
  _options: OpenCropperOptions
): Promise<VisionImageAsset> {
  throw createNotImplementedError('openCropper');
}
