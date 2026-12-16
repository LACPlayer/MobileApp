
# LACPlayer Mobile

LACPlayer Mobile is a native mobile application built with React Native and Expo. It acts as a remote control for the LACPlayer desktop media center, allowing users to browse their media library and control playback remotely.

## Screenshots

| Screen | Description |
| ------ | ----------- |
| ![Library](./docs/images/library.jpeg) | Media library |
| ![Remote](./docs/images/remote.jpeg) | Remote control |
| ![Listen live](./docs/images/live.jpeg) | Listen live screen |
| ![Queue](./docs/images/queue.jpeg) | Queue screen |

## Requirements

Make sure the following dependencies are installed:

- Node.js (>= 22.13.0)
- npm
- An Android or iOS device, or a compatible emulator
- Expo Go (optional, for development and testing with Expo Go)

### Install dependencies

Install the project dependencies:

```bash
npm install
```

## Installation

Clone the repository and navigate to the project directory:

```bash
git clone https://github.com/LACPlayer/MobileApp.git
cd MobileApp/LACPlayer
```

Install the project dependencies:

```bash
npm install
```

Configure the environment variables:

```bash
cp .env.example .env
```

Update the `.env` file with the IP address of the machine hosting the LACPlayer desktop media center.

## Run

Install Expo Go on your Android or iOS device.

Start the development server:

```bash
npx expo start --go
```

Scan the QR code displayed in the terminal:

- **Android:** Open Expo Go and scan the QR code.
- **iOS:** Scan the QR code with the Camera app and open the project in Expo Go.

If your device cannot connect to your computer through the local network, use tunnel mode:

```bash
npx expo start --go --tunnel
```

Make sure your computer and mobile device are connected to the same Wi-Fi network when using the default connection mode.

**Note:** On a physical iOS device, Expo Go and the Expo CLI must be signed in to the same Expo account.

## Build

The application is built using Expo Application Services (EAS).

### 1. Setup

Install EAS CLI:

```bash
npm install --global eas-cli
```

Log in to your Expo account:

```bash
eas login
```

An Expo account with access to the LACPlayer Expo project is required to create builds.

### 2. First-time iOS device registration

**If this is the first time you are building for a particular iPhone**, the device must be registered before installing an iOS development or preview build.

Run:

```bash
eas device:create
```

Follow the instructions to generate a registration link, then open it on the iPhone you want to register.

Once the device has been registered, **wait for the team member who has access to the Apple Developer Program subscription** to update the Ad Hoc provisioning profile and include the new device.

This step only needs to be completed once per device, unless a new device needs to be registered.

### 3. Create builds

Once your iPhone is registered and included in the provisioning profile, you can create builds:

Create an iOS development build:

```bash
eas build --platform ios --profile development
```

Create an iOS preview build:

```bash
eas build --platform ios --profile preview
```

Builds are generated using Expo's cloud infrastructure.

**Note:** iOS builds distributed through Ad Hoc provisioning (build development and preview) can only be installed on registered devices included in the provisioning profile. When a new device is added, the provisioning profile must be updated and a new build generated before that device can install it.

## Build Commands

| **Command** | **Description** |
| ----------- | --------------- |
| `npm install` | Install project dependencies |
| `npx expo start --go` | Start the development server with Expo Go |
| `npx expo start --go --tunnel` | Start the development server in tunnel mode |
| `npx expo start --clear` | Clear the Metro bundler cache |
| `npx expo-doctor` | Check the project configuration |
| `eas build --platform ios --profile development` | Build the iOS development version |
| `eas build --platform ios --profile preview` | Build the iOS preview version |
| `eas build --platform ios --profile production` | Build the iOS production version |

## Tests

Run the test suite:

Will be added later

## Project Technologies

- **Language:** TypeScript / JavaScript
- **Framework:** React Native
- **Platform:** Expo
- **Navigation:** Expo Router
- **Communication:** HTTP / WebSocket
- **Target Platforms:** iOS

## Documentation

Additional documentation is available in the `docs/` directory.

| **Document** | **Description** |
| ------------ | --------------- |
| [Remote control (user guide)](docs/remoteControl.md) | A document to explain how to install and use the remote control
| [Mobile App (developer documentation)](docs/mobileApp.md) | A document for developer to understand the architecture, connection to Media Center, build...

## Use of AI

ChatGPT was used to help understand technical concepts such as accessibility with React Native and component animations. The AI was used to understand and help with implementing the accessibility part of the slider component, as well as guide the developer through the process of animating and handling drag gestures to change the position of an item. 

The Figma AI agent was also used to help create the mobile application mockups. The team defined the color palette and structure of each screen while the AI agent helped with the implementation.

## Contributing

Contributions are welcome!

Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before submitting changes.

## License

This project is distributed under the license specified in the [LICENSE](./LICENSE) file.
