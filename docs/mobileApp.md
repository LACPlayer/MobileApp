# Mobile app - developer documentation

## App architecture

### Project structure

```text
docs/
LACPlayer/
|    ├──assets/
|    ├──src/
|       ├── app/
|       ├── components/
|       ├── hooks/
|       ├── services/
|       ├── contexts/
|       ├── constants/
|       └── types/
```

- assets/: Contains the resources used by the application, such as images, icons and fonts
- app/: Contains the application's screens and navigation structure, managed with Expo Router
- components/: Contains reusable UI elements shared across different screens
- hooks/: Contains custom hooks used to share logic and manage application behavior
- services/: Handles communication with the Media Center, including API requests and real-time communication
- contexts/: Manages shared application state and makes it accessible to different parts of the application
- constants/: Stores values used throughout the application, such as configuration values and fixed settings
- types/: Contains TypeScript types and interfaces used to keep data structures consistent across the project

### Application architecture

- User interface: Displays the screens and handles user interactions
- Application logic: Uses hooks to manage reusable logic and application behavior
- Communication: Uses services to exchange data with the Media Center
- Shared state: Uses contexts to share information between screens

### Technologies

- React Native: Used to build the mobile application with native components
- Expo: Provides the development environment and tools used to run and build the application
- Expo Router: Handles navigation between screens using a file-based routing system
- TypeScript: Adds static typing to JavaScript, helping prevent errors and making the code easier to maintain
- EAS (Expo Application Services): Used to generate and distribute iOS application builds

## Connection to Media Center

### Prerequisites

- Your Media Center needs to be turned on
- Your phone and the Media Center must be connected to the same local network

### Discovery
- The app uses Zeroconf to find the Media Centers on the local network
- The app automatically searches for Media Center once you are on the "Connect your Media Center" screen
- If your Media Center does not appear, you can restart the search by clicking on the button
- Once your Media Center appears, click on it to continue the pairing process

### Pairing process
- You can either type a code or scan a QR code for the pairing process
- Both the code and QR code will be displayed on your Media Center
- If you want to use the QR code, click on the button to scan on your mobile app and scan the QR code on the Media Center
- Else, you can enter the code displayed by the Media Center and then click on Validate
- If everything went well, you should be directed to the media library page
- The mobile application communicates with the Media Center through HTTP requests

## Start the app

### Requirements

Make sure the following dependencies are installed:

- Node.js (>= 22.13.0)
- npm
- An iOS device, or a compatible emulator
- Expo Go (optional, for development and testing with Expo Go)

### Installation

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

### Run

Install Expo Go on your iOS device.

Start the development server:

```bash
npx expo start --go
```

Scan the QR code displayed in the terminal:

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