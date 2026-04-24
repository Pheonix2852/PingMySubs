![Project Cover](assets/Mockup.png)

# PingMySubs

![Version](https://img.shields.io/badge/version-1.0.0-0ea5e9)
![Platform](https://img.shields.io/badge/platform-Expo%20%7C%20React%20Native-111827)
![Language](https://img.shields.io/badge/language-TypeScript-3178c6)

PingMySubs helps users track recurring subscriptions in one place.

It is a mobile-first app built with Expo Router that combines authentication, subscription management, and analytics events so users can quickly see what is active, what renews soon, and what to review or cancel.

## 🚀 What the Project Does

- Authenticates users and gates the app behind secure sign-in.
- Shows a home dashboard with current subscriptions and upcoming renewals.
- Lets users create new subscriptions with category and billing frequency.
- Provides a searchable subscriptions view for faster account cleanup.
- Captures product analytics events for key user actions.

## 🛠 Tech Stack

- Frontend: React Native, Expo, Expo Router
- Styling: NativeWind, Tailwind CSS, global utility classes
- State Management: Zustand
- Auth: Clerk for Expo
- Analytics: PostHog (posthog-react-native)
- Utilities: Day.js, clsx
- Language and Tooling: TypeScript, ESLint, PostCSS

## ✨ Features

- Onboarding flow with clear app value proposition
- Email and password sign-in with verification support
- Protected tab navigation for authenticated users
- Home dashboard with upcoming renewals window
- Add-subscription modal with validation and category tagging
- Expandable subscription cards with detailed billing metadata
- Search subscriptions by name, category, or plan
- Settings page with profile snapshot and sign-out

## 💡 Why This Project is Useful

Subscription sprawl makes it easy to lose track of recurring charges. PingMySubs gives users a single surface to monitor renewals, identify unnecessary spending, and stay in control of monthly commitments.

It is especially useful for freelancers, students, creators, and developers who depend on many tools across design, productivity, and AI.

The differentiator is the combination of simple UX, authenticated user flows, and event instrumentation from day one, making it practical both as a consumer app and as a production-ready starter for subscription-based product ideas.

## Quick Start

### Prerequisites

- Node.js 18+
- npm
- Expo-compatible device, emulator, or simulator

### Install

```bash
npm install
```

### Configure Environment

Create a .env file in the project root:

```bash
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
EXPO_PUBLIC_POSTHOG_API_KEY=your_posthog_api_key
EXPO_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
```

### Run

```bash
npm run start
```

Optional platform commands:

```bash
npm run android
npm run ios
npm run web
```

## Project Structure

```text
app/
  (auth)/           # Authentication routes
  (tabs)/           # Main app tabs (home, subscriptions, insights, settings)
  onboarding.tsx    # Entry onboarding screen
components/         # Shared UI building blocks
constants/          # Theme, icons, and seed data
lib/                # Store and utility helpers
src/config/         # Third-party runtime configuration
```
