# Expense Tracker Mini-App

A clean, production-quality React Native expense tracking application built with Expo, TypeScript, Zustand, and React Navigation.

## 📱 Features

### Transaction List Screen
- Displays 20 mock transactions across 7 categories
- **Pull-to-refresh** functionality
- **Search** by merchant name (real-time filtering)
- **Category filter chips** (horizontal scroll)
- Summary card showing total expenses
- Floating Action Button to add new transactions
- **Currency**: Fully internationalized for **Naira (₦)**

### Transaction Detail Screen
- Hero section with large amount display and category icon
- Full transaction information: merchant, category, date, status, description
- Color-coded status badges (completed, pending, failed)

### Add Transaction Screen
- Validated form with:
  - **Naira (₦)** amount input (decimal-pad keyboard)
  - Merchant name (auto-capitalize)
  - Category picker (bottom sheet modal)
  - Date picker (native picker)
  - Optional description (multiline)
- Inline validation error messages
- Adds transaction to local state immediately

---

## 🏗️ Architecture & Decisions

### Tech Stack
| Technology | Purpose |
|---|---|
| **Expo (SDK 52)** | Fast setup, cross-platform tooling |
| **TypeScript** | Type safety across the entire codebase |
| **Zustand** | Lightweight state management (chosen over Redux for simplicity at this scale) |
| **React Navigation (Native Stack)** | Performant native navigation with typed params |
| **@react-native-community/datetimepicker** | Native date picker component |

### Folder Structure
```
src/
├── components/        # Reusable UI components
├── constants/         # Static config (categories, colors)
├── data/              # Mock data
├── navigation/        # Navigation setup
├── screens/           # Screen components
├── store/             # Zustand state management
├── types/             # TypeScript type definitions
└── utils/             # Utility/helper functions
    └── formatters.ts
```

### Key Design Decisions

1. **Zustand over Redux/Context**: Chosen for minimal boilerplate and excellent TypeScript support. At this app's scale, a lightweight store is the right tool — no middleware or reducers needed.

2. **Stable Derived State via useMemo**: Filtering and searching are computed directly within the `TransactionListScreen` using `useMemo`. This pattern (deriving from atomic store values) ensures stability and prevents the "infinite loop" pitfalls common with complex store-side selectors.

3. **Memoized UI Components**: `TransactionCard` and `CategoryChip` use `React.memo` to prevent unnecessary re-renders in the list, ensuring smooth 60fps scrolling on both iOS and Android.

4. **FlatList over ScrollView**: Virtualized list for better performance with larger datasets.

5. **Category Picker as Bottom Sheet Modal**: Provides a native feel rather than a standard dropdown, which is often difficult to use correctly on mobile platforms.

6. **Currency Handling**: Built with a dedicated `formatAmount` utility that prepends the Naira (`₦`) symbol and handles thousands separators, ensuring consistent formatting across all screens.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or later)
- npm or yarn
- Expo Go app on your mobile device (optional, for testing on physical device)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd Assignment

# Install dependencies
npm install

# Start the development server
npx expo start
```

### Running the App
- **Android Emulator**: Press `a` in the terminal
- **iOS Simulator**: Press `i` in the terminal
- **Physical device**: Scan the QR code with Expo Go

---

## 🧪 Testing

### Manual Test Cases
1. **List Screen**: Open app → 20 transactions visible → pull to refresh → spinner appears
2. **Search**: Type "Shell" → only Shell Gas Station visible → clear → all transactions return
3. **Category Filter**: Tap "Groceries" chip → only grocery transactions shown → tap "All" → reset
4. **Detail Screen**: Tap any transaction → detail screen with full info → back button returns to list
5. **Add Transaction**: Tap + FAB → fill form → submit with empty fields (validation errors appear) → complete form → submit → transaction appears in list. All amounts show `₦`.

---

## 📝 Notes

- All transactions are stored in-memory via Zustand (no persistence layer) as this is a demo app.
- The app utilizes a consistent purple (`#6c5ce7`) primary color scheme.
- Responsive design ensured via Flexbox layout system.
