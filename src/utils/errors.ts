export class VisionImagePickerError extends Error {
  code: string;

  constructor(code: string, message: string) {
    super(message);
    this.name = 'VisionImagePickerError';
    this.code = code;
  }
}

export function createNotImplementedError(feature: string) {
  return new VisionImagePickerError(
    'ERR_NOT_IMPLEMENTED',
    `${feature} has not been implemented yet.`
  );
}

export function createProviderMissingError() {
  return new VisionImagePickerError(
    'ERR_PROVIDER_MISSING',
    'VisionImagePickerProvider is not mounted. Wrap your app with VisionImagePickerProvider before using openCamera, openPicker, or openCropper.'
  );
}
