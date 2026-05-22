export type VisionImageSource = 'camera' | 'picker' | 'cropper';

export type VisionImageAsset = {
  path: string;
  uri: string;
  width: number;
  height: number;
  mime: string;
  size?: number;
  filename?: string;
  exif?: Record<string, unknown>;
  source: VisionImageSource;
};

export type CameraType = 'back' | 'front';

export type FlashMode = 'off' | 'on' | 'auto';

export type VisionImageCameraControls = {
  flash?: boolean;
  torch?: boolean;
  zoom?: boolean;
  tapToFocus?: boolean;
  switchCamera?: boolean;
  grid?: boolean;
};

export type OpenCameraOptions = {
  mediaType?: 'photo';
  cameraType?: CameraType;
  cropping?: boolean;
  cropAspectRatio?: number;
  compressImageQuality?: number;
  includeExif?: boolean;
  saveToPhotos?: boolean;
  controls?: VisionImageCameraControls;
};

export type OpenPickerOptions = {
  mediaType?: 'photo';
  multiple?: boolean;
  cropping?: boolean;
  cropAspectRatio?: number;
  compressImageQuality?: number;
};

export type OpenCropperOptions = {
  path: string;
  cropAspectRatio?: number;
  width?: number;
  height?: number;
  compressImageQuality?: number;
};

export type VisionImageCameraProps = {
  options?: OpenCameraOptions;
  onCapture: (asset: VisionImageAsset) => void;
  onCancel?: () => void;
  onError?: (error: Error) => void;
};

export type VisionImageCropperProps = {
  image: VisionImageAsset;
  options?: OpenCropperOptions;
  onCrop: (asset: VisionImageAsset) => void;
  onCancel?: () => void;
  onError?: (error: Error) => void;
};
