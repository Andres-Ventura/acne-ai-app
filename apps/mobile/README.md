# Clear Skin AI - Mobile App

A React Native Expo app for AI-powered skincare analysis and recommendations.

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- Expo CLI: `npm install -g @expo/cli`
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. **Install dependencies:**
   ```bash
   cd apps/mobile
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Run on device/simulator:**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your device

## 📱 Features Implemented

### ✅ Onboarding Screen
- **Welcome screen** with colorful character illustration
- **Language selector** (EN, ES, ZH, HI, AR)
- **Get Started** and **Sign In** buttons
- Matches the provided UI mockup design

### ✅ Questionnaire Flow
- **Progress bar** showing completion status
- **Character avatar** with speech bubbles
- **Multiple choice questions** with selection states
- **Continue/Back navigation** buttons
- Follows UI design specifications

### ✅ Design System
- **NativeWind** (Tailwind CSS for React Native)
- **Custom color palette** matching brand colors:
  - Primary Teal: `#1AC9A4`
  - Progress Yellow: `#FEC21E`
  - Light Teal: `#E6F8F6`
  - Hover Teal: `#6BD9E6`
- **Typography** using Roboto font family
- **Consistent spacing** and border radius (12px)

## 🎨 UI Components

### OnboardingScreen
- Header with logo and language selector
- Character illustration placeholder
- Welcome text matching screenshot
- Action buttons with proper styling

### QuestionnaireScreen  
- Progress indicator
- Character avatar with speech bubble
- Multiple choice options with selection states
- Disabled/enabled continue button logic

### LanguageSelector
- Modal-based language selection
- Flag emojis and language codes
- Selection state management

## 🔧 Technical Stack

- **React Native** with Expo SDK 50
- **TypeScript** for type safety
- **NativeWind** for styling (Tailwind CSS)
- **React Navigation** v6 for navigation
- **Expo Status Bar** for status bar management

## 📁 Project Structure

```
src/
├── screens/
│   ├── OnboardingScreen.tsx    # Welcome/landing screen
│   └── QuestionnaireScreen.tsx # Sample question flow
├── components/
│   └── LanguageSelector.tsx    # Language selection modal
├── assets/                     # Images and static files
└── App.tsx                     # Main app component
```

## 🎯 Next Steps

1. **Add actual character illustrations** to replace placeholders
2. **Implement complete questionnaire flow** with multiple questions
3. **Add authentication screens** (sign up/sign in)
4. **Integrate camera functionality** for skin analysis
5. **Connect to backend API** for data persistence
6. **Add state management** (Zustand/Redux)

## 🎨 Design Notes

The implementation follows the provided UI specifications:
- **Mobile-first responsive design**
- **Consistent 12px border radius** for all interactive elements
- **Proper color usage** matching the brand palette
- **Typography hierarchy** with appropriate font weights
- **Touch-friendly button sizes** (56px height)
- **Smooth transitions** and hover states

[Bracketed Insights] **NativeWind Integration**: Uses Tailwind's utility-first approach in React Native, enabling rapid UI development with consistent design tokens.

--- DEEP DIVE (using THIS code): NativeWind transforms Tailwind classes into React Native StyleSheet objects at build time. Our `className="bg-primary-teal rounded-custom"` becomes `{ backgroundColor: '#1AC9A4', borderRadius: 12 }` - giving us web-like styling with native performance (no runtime CSS parsing overhead). 