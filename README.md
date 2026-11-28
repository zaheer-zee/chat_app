# 💬 ChatApp

A fully-featured mobile chat application built with **Expo SDK 58**, **React Native 0.88**, and **Expo Router** — supporting both iOS and Android with a polished, WhatsApp-inspired UI.

---

## 📱 Screenshots

> Run the app locally with `npx expo start` to see it in action.

---

## ✨ Features

### Chat List Screen
- 📋 Scrollable list of all conversations with avatar, last message preview, and timestamp
- 🔴 Unread message badge counter per conversation
- 📌 Pin/unpin conversations (pinned chats always appear at the top)
- 🔍 Live search — filter by contact name or message content
- 🏷️ Filter chips — **All**, **Unread**, **Pinned**
- ✏️ Compose button to start a new chat
- 🧮 Total unread count shown in the tab bar badge

### Chat Detail Screen
- 💬 Full conversation view with sent/received message bubbles
- ✅ Read receipt checkmarks on sent messages
- ⌨️ Animated **typing indicator** (three-dot bounce) while contact is "replying"
- 🤖 **Smart auto-reply** — contacts respond contextually based on your message
- ⚡ Quick-reply chips (Hey!, Sounds good 👍, On my way!, Let's talk soon)
- 🗑️ Long-press a message to delete it individually
- 🧹 Clear entire conversation with a single tap
- ⬇️ Auto-scroll to the latest message
- 🟢 Online / last seen status in the header
- ⌨️ `KeyboardAvoidingView` for smooth input on iOS and Android

### New Chat Screen
- 🆕 Start a conversation with any custom contact name
- 📒 Browse and jump to existing contacts

### Settings Screen
- 👤 Editable user profile (display name & status message)
- 🌙 **Dark Mode** toggle — full dark theme across all screens
- 💬 **Simulated Replies** toggle — enable/disable auto-reply
- ✅ **Read Receipts** toggle — show/hide delivery checkmarks
- 🔄 Reset demo data — restore original conversations and settings

---

## 🏗️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Expo SDK | 58 | App framework and tooling |
| React Native | 0.88 | Cross-platform mobile UI |
| Expo Router | 58 | File-based navigation |
| TypeScript | 6.0 | Type safety |
| AsyncStorage | 2.2 | Persistent local storage |
| @expo/vector-icons | 15 | Ionicons icon set |
| expo-haptics | 58 | Tactile feedback on interactions |
| react-native-safe-area-context | 5.11 | Safe area insets |
| react-native-screens | 4.30 | Native navigation screens |

---

## 📁 Project Structure

```
chat_app/
├── src/
│   ├── app/                     # Expo Router screens (file-based routing)
│   │   ├── _layout.tsx          # Root stack + SafeAreaProvider + ChatProvider
│   │   ├── (tabs)/
│   │   │   ├── _layout.tsx      # Bottom tab navigator
│   │   │   ├── index.tsx        # Chats list screen
│   │   │   └── settings.tsx     # Settings screen
│   │   ├── chat/
│   │   │   └── [id].tsx         # Chat detail screen (dynamic route)
│   │   └── new-chat.tsx         # New chat modal screen
│   ├── components/
│   │   ├── Avatar.tsx           # Circular avatar with online dot
│   │   ├── ChatItem.tsx         # Single row in the chat list
│   │   ├── MessageBubble.tsx    # Sent/received message bubble
│   │   ├── TypingIndicator.tsx  # Animated three-dot typing indicator
│   │   └── ChatActionModal.tsx  # Long-press action sheet (pin/unread/delete)
│   ├── context/
│   │   └── ChatContext.tsx      # Global state, AsyncStorage persistence, auto-reply logic
│   ├── constants/
│   │   └── theme.ts             # Light and dark colour palettes
│   ├── types/
│   │   └── chat.ts              # TypeScript interfaces (Chat, Message, Settings…)
│   └── utils/
│       └── chatHelpers.ts       # Avatar colours, initials, time formatter, smart replies
├── data/
│   └── chats.json               # 50-contact demo dataset
├── assets/                      # Icons, splash screen, favicons
├── app.json                     # Expo app config (scheme, icons, package ID)
├── eas.json                     # EAS Build profiles (development / preview / production)
├── tsconfig.json                # TypeScript config
├── eslint.config.js             # ESLint flat config (eslint-config-expo)
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) 18+
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (`npm install -g expo-cli`)
- iOS Simulator (macOS) or Android Emulator, **or** the [Expo Go](https://expo.dev/client) app on your phone

### Installation

```bash
# Clone the repo
git clone https://github.com/zaheer-zee/chat_app.git
cd chat_app

# Install dependencies
npm install

# Start the dev server
npx expo start
```

Then press:
- `i` to open in iOS Simulator
- `a` to open in Android Emulator
- Scan the QR code with **Expo Go** on your phone

---

## 📦 Building for Production

This project uses [EAS Build](https://docs.expo.dev/build/introduction/) for cloud builds — no Xcode or Android Studio required.

```bash
# Install EAS CLI
npm install -g eas-cli

# Log in to your Expo account
eas login

# Build Android APK
eas build --platform android --profile production

# Build iOS (requires Apple Developer account)
eas build --platform ios --profile production
```

---

## 🗺️ Navigation Architecture

```
Root Stack (_layout.tsx)
├── (tabs)                     ← Bottom tab navigator
│   ├── index          (/)     ← Chats list
│   └── settings       (/settings)
├── chat/[id]          (/chat/42)   ← Dynamic chat detail
└── new-chat           (/new-chat)  ← Modal
```

---

## 🎨 Theming

The app supports full **light and dark mode** via a custom `ThemeColors` system defined in [`src/constants/theme.ts`](src/constants/theme.ts). Every component reads colours from `useChats().colors`, so toggling dark mode in Settings instantly re-renders the entire UI with no flicker.

---

## 💾 Data Persistence

All chat messages, profile info, and settings are saved to the device using `@react-native-async-storage/async-storage`. Data survives app restarts and can be fully reset from the Settings screen.

---

## 🧪 Code Quality

```bash
npx tsc --noEmit      # TypeScript type check (0 errors)
npx expo lint         # ESLint (0 errors, 0 warnings)
npx expo export       # Metro bundle check
```

---

## 📄 License

MIT © 2024 Zaheer Choudhari
