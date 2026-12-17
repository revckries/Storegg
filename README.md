<h1 align="center">Storegg App</h1>
<p align="center">
  <strong>Cross-Platform Pocket Marketplace & Egg Minigame (Android, iOS & iPadOS)</strong>
</p>

---

## Overview

**Storegg** is an Expo + React Native marketplace application paired with an egg-cracking coin minigame. Browse live products from the FakeStore API, filter by category or search query, buy items using your coin wallet, earn extra coins in the minigame, and manage or resell your inventory in **My Products**.

---

## Key Features

- **Responsive Cross-Device Layout:** Adapts automatically across compact Android phones, standard iPhones, foldables, and iPads (including multi-column grids, tablet split views, safe-area insets, and orientation changes).
- **Marketplace Browsing:** Switch smoothly between responsive **Grid** (2–4 columns based on screen width) and **List** views, filter by category chips, pull to refresh, and search in real time.
- **Product Detail & Image Zoom:** View ratings, descriptions, coin pricing, affordability indicators, and full-screen image zoom.
- **Egg Minigame:** Spend session tokens (up to 5) to crack animated eggs and win Gold (+100), Silver (+50), or Bronze (+20) coin rewards with haptic feedback on mobile.
- **Animated Splash Screen:** Custom 3D-styled launch splash screen (`AppSplashScreen`) with smooth multi-stage choreography across phones, tablets, and web.
- **Inventory & Reselling:** Inspect owned products in **My Products**, track total collection value, and resell items for an instant coin refund.
- **Profile & Wallet Overview:** Customize display name, username, email, bio, and avatar color, view wallet/activity stats, and reset demo sessions cleanly.

---

## Architecture (Clean Frontend & Backend Separation)

```text
Storegg/
├── app/                         # Thin Expo Router entry routes
│   ├── _layout.tsx              # SafeAreaProvider, StoreProvider, Stack & BottomNavBar
│   ├── index.tsx                # Home route
│   ├── detail/[id].tsx          # Product detail route
│   ├── minigame/index.tsx       # Minigame route
│   ├── my-products/index.tsx    # Owned products route
│   └── profile/index.tsx        # Profile route
├── src/
│   ├── constants/
│   │   └── assets.ts            # Centralized static asset references
│   ├── backend/                 # Data, API, domain services & persistence
│   │   ├── api/                 # Axios HTTP client, endpoints, normalized ApiError
│   │   ├── services/            # productService (TTL cache), walletService, minigameService, profileService
│   │   ├── storage/             # Cross-platform wallet & profile state persistence
│   │   └── types/               # Strict TypeScript domain models
│   └── frontend/                # UI theme, responsive engine, hooks & components
│       ├── components/
│       │   ├── layout/          # Persistent safe-area BottomNavBar & AppSplashScreen
│       │   ├── minigame/        # EggStage, TokenIndicator, PrizeLegend
│       │   ├── products/        # ProductCard, CategoryFilter, ImageZoomModal, OwnedProductModal
│       │   ├── profile/         # ProfileAvatar, ProfileStatCard, ProfileMenuItem, EditProfileModal
│       │   └── ui/              # AppHeader, AppButton, CoinBadge, SearchBar, EmptyState, ConfirmModal, ScreenContainer
│       ├── context/             # StoreContext connecting UI to backend services
│       ├── hooks/               # useProducts, useProductDetail
│       ├── screens/             # HomeScreen, ProductDetailScreen, MinigameScreen, MyProductsScreen, ProfileScreen
│       ├── theme/               # Design tokens (COLORS, SPACING, RADIUS, TYPOGRAPHY, SHADOWS)
│       └── utils/               # useResponsive(), currency formatting, haptics
├── __tests__/                   # Jest unit tests for backend services
└── assets/                      # Fonts and image assets
```

---

## Tech Stack

| Category | Tools / Frameworks |
| :--- | :--- |
| **Framework** | Expo SDK 58, React 19.3, React Native 0.88 |
| **Routing** | Expo Router (~58) |
| **Language** | TypeScript (strict mode) |
| **Networking** | Axios + in-memory TTL product cache |
| **Testing** | Jest + `jest-expo` |

---

## Getting Started

### Prerequisites

- Node.js (v22.13+ recommended) and npm
- Expo Go app on Android/iOS, or Android Studio / Xcode Simulator

### Setup & Run

```bash
npm install
npx expo start
```

### Verification Commands

```bash
npm run typecheck   # Strict TypeScript check (tsc --noEmit)
npm test            # Run Jest unit tests
```
