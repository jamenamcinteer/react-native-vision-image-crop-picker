import type { OpenPickerOptions, VisionImageAsset } from '../types';
import { createNotImplementedError } from '../utils/errors';

export async function openPicker(
  _options: OpenPickerOptions = {}
): Promise<VisionImageAsset | VisionImageAsset[]> {
  throw createNotImplementedError('openPicker');
}
