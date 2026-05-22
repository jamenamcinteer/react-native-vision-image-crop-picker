import React from 'react';

type VisionImagePickerProviderProps = {
  children: React.ReactNode;
};

export function VisionImagePickerProvider({
  children,
}: VisionImagePickerProviderProps) {
  return <>{children}</>;
}
