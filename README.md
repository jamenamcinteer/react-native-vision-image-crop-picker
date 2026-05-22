# @react-native-labs/vision-image-picker

An in-app React Native camera, image picker, and cropper powered by `react-native-vision-camera`.

This package is intended to provide a modern alternative to native-camera-launching image picker libraries by allowing apps to render a fully custom React Native camera experience.

## Installation

```bash
yarn add @react-native-labs/vision-image-picker
```

## Peer Dependencies

Install compatible versions of these peer dependencies in your app:

- `react`
- `react-native`
- `react-native-vision-camera`
- `react-native-reanimated`
- `react-native-gesture-handler`

## Expo Example App

```bash
yarn install
yarn --cwd example install
yarn example
```

## Status

This package is currently in early development. The initial structure is scaffolded, but camera capture, picker, and cropper functionality are not implemented yet.

## Planned Features

- In-app VisionCamera photo capture
- Pinch-to-zoom
- Tap-to-focus
- Flash and torch controls
- Front/back camera switching
- Optional crop flow after capture
- Photo picker wrapper
- Promise-based API
- Component-based API
