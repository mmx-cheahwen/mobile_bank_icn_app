# CN Scanner App

A React Native mobile application for scanning and processing Cross-Network (CN) QR codes across multiple countries and banking networks. The app enables merchants and customers to scan QR codes, extract payment reference data, and submit transaction information to backend APIs.

## Overview

CN Scanner App is a cross-platform mobile application built with Expo and React Native that provides multi-region QR code scanning capabilities. It supports simulating payment processing for banks and financial institutions in Singapore and Malaysia, allowing users to scan payment QR codes and automatically forward transaction data to configured endpoints.

## Features

- **Multi-Country Support**: Handles QR code scanning for Singapore and Malaysia regions
- **Multi-Account Type Support**: Supports different account types:
  - Singapore: Retail and Customer accounts
  - Malaysia: OCBC ICN accounts
- **QR Code Scanning**: Real-time QR code detection using the device camera
- **EMV Tag Parsing**: Automatically parses QR data using EMV tag structure and extracts billing references
- **Seamless API Integration**: Automatically submits extracted data to region-specific backend endpoints
- **Cross-Platform**: Runs on iOS, Android, and Web platforms

## Technology Stack

- **Framework**: React Native (0.81.5)
- **Runtime**: Expo (~54.0.33)
- **Language**: TypeScript (~5.9.2)
- **Navigation**: React Navigation (v7.2.2)
  - React Navigation Native Stack for screen management
- **Camera/Barcode**: 
  - Expo Camera (~17.0.10)
- **UI Framework**: React (19.1.0)
- **Utilities**: 
  - PromptParse (^1.5.0) - For EMV tag parsing
  - React Native Safe Area Context (~5.6.0)
  - React Native Screens (~4.16.0)

## Project Structure

```
CNScannerApp/
├── src/
│   ├── screens/
│   │   ├── HomeScreen.tsx         # Main menu with country/account selection
│   │   ├── ScannerScreen.tsx      # QR code scanning interface
│   │   └── ResultScreen.tsx       # Transaction result display
│   ├── constants/
│   │   ├── endpoint.ts            # API endpoints configuration
│   │   └── reqBody.ts             # Request body templates
│   └── index.ts                   # Entry point
├── assets/                        # App icons and images
├── App.tsx                        # Root component and navigation setup
├── app.json                       # Expo configuration
├── package.json                   # Dependencies and scripts
├── tsconfig.json                  # TypeScript configuration
└── README.md                      # This file
```

## Installation & Setup

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager
- Expo CLI: `npm install -g expo-cli`
- For iOS: Xcode (macOS only)
- For Android: Android Studio and SDK

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd CNScannerApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Expo CLI** (if not already installed)
   ```bash
   npm install -g expo-cli
   ```

4. **Configure Endpoints** (if needed)
   - Edit [src/constants/endpoint.ts](src/constants/endpoint.ts) to update API endpoints
   - Edit [src/constants/reqBody.ts](src/constants/reqBody.ts) for request body templates

## Running the Application

### Development Mode

**iOS (macOS only)**
```bash
npm run ios
```

**Android**
```bash
npm run android
```

**Web**
```bash
npm run web
```

**Universal (Expo Go)**
```bash
npm start
```
Then scan the QR code with the Expo Go app on your device.

## Configuration

### API Endpoints

The app communicates with region-specific API endpoints defined in [src/constants/endpoint.ts](src/constants/endpoint.ts):

**Singapore:**
- Retail: `https://staging.moneymaxservices.com/api/payment/dbs/callback/dummy/notifyCN`
- Customer: `https://staging.moneymaxservices.com/api/payment/dbs/callback/dummy/max/notifyCN`

**Malaysia:**
- OCBC ICN: `https://mystaging.moneymaxservices.com/api/payment/ocbc/callback/dummy/notifyCN`

### Request Templates

Default request body templates for each region and account type are configured in [src/constants/reqBody.ts](src/constants/reqBody.ts). These templates include:
- Header information (country code, message ID, organization ID, timestamp)
- Transaction info (remittance info, amount details, party information)
- Region-specific fields and formats

## Usage

### Application Flow

1. **Home Screen**
   - User selects country (Singapore or Malaysia)
   - User selects account type based on country
   - Navigates to Scanner Screen

2. **Scanner Screen**
   - Camera feed displays QR code capture area
   - Automatically scans QR codes when in view
   - Extracts EMV tag 62 data (billing reference from tag 01)
   - Populates request body with extracted billing reference
   - Submits transaction data to appropriate endpoint
   - Shows loading indicator during submission
   - Navigates to Result Screen on success
   - Shows error alert on failure with retry option

3. **Result Screen**
   - Displays the extracted billing reference ID as JSON
   - Provides "Back to Home" button for new transactions

### User Interaction

1. Launch app
2. Select country and account type from home screen
3. Grant camera permissions when prompted
4. Point camera at QR code
5. App automatically scans and processes QR code
6. Review extracted billing reference on result screen
7. Return to home to scan another code

## Technical Details

### QR Code Processing

The app uses the PromptParse library to parse QR data in EMV format:

1. **Raw QR Data**: Initial QR code scan data
2. **Parse to EMV Tags**: Convert raw data to EMV tag structure
3. **Extract Tag 62**: Get EMV tag 62 content (bill reference information)
4. **Parse Tag 62**: Parse tag 62 as sub-tags
5. **Extract Tag 01**: Get billing reference from sub-tag 01
6. **Update Request Body**: Populate the appropriate field based on country:
   - Singapore: `body.txnInfo.customerReference`
   - Malaysia: `body.RequestBody.BankTransactionReference`
7. **Submit to Endpoint**: POST request with updated body to country-specific endpoint

### Navigation Structure

```
Home Screen
├── Scanner Screen (Singapore → Retail/Customer)
│   └── Result Screen
└── Scanner Screen (Malaysia → OCBC ICN)
    └── Result Screen
```

Type-safe navigation is implemented using `RootStackParamList`:
```typescript
type RootStackParamList = {
  Home: undefined;
  Scanner: { country: string; type: string };
  Result: { data: any };
};
```

### Error Handling

- Camera permission errors: Display permission message
- API errors: Show alert with retry option to re-enable scanning
- Network errors: Caught and displayed to user with retry capability

## Permissions

The app requires the following permissions:

- **Camera**: For QR code scanning
  - iOS: Requires user permission prompt
  - Android: Requires runtime permission

## Dependencies Overview

| Package | Version | Purpose |
|---------|---------|---------|
| expo | ~54.0.33 | React Native framework |
| react-native | 0.81.5 | Mobile UI framework |
| @react-navigation/native | ^7.2.2 | Navigation core |
| @react-navigation/native-stack | ^7.14.11 | Stack-based navigation |
| expo-camera | ~17.0.10 | Camera access |
| expo-barcode-scanner | ^13.0.1 | QR code scanning |
| promptparse | ^1.5.0 | EMV tag parsing |
| react-native-safe-area-context | ~5.6.0 | Safe area handling |
| react-native-screens | ~4.16.0 | Native screen optimization |

## Troubleshooting

### Camera Not Working
- Check that camera permissions are granted in device settings
- Ensure app is not running in background
- Restart the app

### QR Code Not Scanning
- Ensure QR code is well-lit and in focus
- Try moving device closer/farther from QR code
- Clean camera lens

### API Request Fails
- Verify internet connection
- Check endpoint URLs in configuration
- Ensure backend services are running

### Expo Go Issues
- Update Expo Go to latest version
- Clear Expo cache: `expo r -c`
- Reinstall dependencies: `npm install`

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make changes and commit: `git commit -am 'Add feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Create Pull Request

## License

This project is private and proprietary.

## Support & Contact

For issues or questions, please contact the development team.
