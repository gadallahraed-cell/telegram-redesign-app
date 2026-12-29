# Telegram Clone — React Native Course Project

A React Native (Expo) recreation of 20 Telegram screens, built as a course
project. All data is fictional and stored locally in the app. There is no
backend, no real SMS verification, and no connection to Telegram servers.

## Prerequisites

- **Node.js 22.13 or newer** (check with `node --version`)
- **Expo Go** installed on your phone, updated to the latest version from the
  App Store / Google Play. This project uses **Expo SDK 58**, which matches
  the current store version of Expo Go (58.0.7).
- Visual Studio Code (or any code editor)
- Phone and computer connected to the **same Wi-Fi network**

## How to run

1. Unzip the project and open the `telegram-clone` folder in VS Code.
2. Open a terminal in VS Code (**Terminal → New Terminal**), enter the app folder, and install dependencies:
   ```bash
  cd telegram-clone
npm install
   ```

3. Start the development server:

   ```bash
   npx expo start
   ```

4. A QR code appears in the terminal.
   - **Android:** open Expo Go and tap **Scan QR code**, then scan it.
   - **iPhone:** open the Camera app, point it at the QR code, and tap the
     notification to open the project in Expo Go.

If the phone cannot connect (for example on a university or office network),
start the server with a tunnel instead:

```bash
npx expo start --tunnel
```

Then scan the new QR code.

## Demo login

- Phone number: any number works. Palestine (+970) is selected by default
  with a sample number already filled in — replace it with your own number,
  or change the country to see the dial code update.
- Verification code: **`12345`** (fixed demo code — no real SMS is sent to
  your number; login is simulated, as the project brief requires).

## Language (English / Arabic)

Open **Settings → Language** and choose **English** or **العربية**. The
whole interface switches immediately, including the layout direction:
Arabic uses a right-to-left layout (rows, back arrows, and the message
composer flip sides), and switching back to English restores left-to-right.
No app restart is needed, in Expo Go or in the APK. The sample chat
content itself stays the same; only the interface text changes.

## Profile pictures

Chats, contacts, the group, and the channels show dummy profile pictures.
They are illustrated images generated for this project and stored locally
in `assets/avatars/` — no real people's photos and no external image
links. The **Mobile Dev Course** group has a phone-and-code image. Newly
created groups/channels fall back to colored initials, like Telegram.

## The 20 screens

1. Welcome
2. Phone number (country selector updates the dial code)
3. Verification code
4. Chat list (pinned, unread, and muted chats)
5. Global search (chats and messages)
6. Contacts
7. New Message
8. Private chat (send messages locally)
9. Contact profile
10. Shared media (Media / Files / Links tabs)
11. Media viewer (previous / next photo)
12. Group chat
13. Group info
14. New group — select members
15. New group — group details
16. Channel feed (posts, views, reactions)
17. Channel info
18. New channel
19. Settings (including the English/Arabic language switch)
20. Chat appearance (light/dark theme, accent color, text size)

## Project structure

```
telegram-clone/
├── App.tsx                     Navigation setup (React Navigation native stack)
├── app.json                    Expo configuration (SDK 58, Android package name)
├── eas.json                    EAS Build profiles (preview = Android APK)
├── assets/                     App icon, splash, media photos, dummy avatars
└── src/
    ├── strings.ts              All UI text, English + Arabic dictionaries
    ├── i18n.tsx                Language state and RTL direction helpers
    ├── theme/
    │   └── AppearanceContext.tsx   Theme, accent color, and text-size state
    ├── data/
    │   └── mockData.ts         Fictional contacts, chats, messages, media
    ├── components/
    │   ├── Avatar.tsx          Colored initials avatar with online dot
    │   ├── MessageBubble.tsx   Reusable chat message bubble
    │   ├── Composer.tsx        Message input bar
    │   └── ui.tsx              Chat header, chat row, list row, empty state
    ├── navigation/
    │   └── types.ts            Route names and parameters
    └── screens/
        ├── AuthScreens.tsx     Welcome, Phone, Verification
        ├── MainScreens.tsx     Chat list, Search, Contacts, New Message
        ├── ChatScreens.tsx     Private chat, profile, media, group
        ├── CreateScreens.tsx   New group, channel feed/info, new channel
        └── SettingsScreens.tsx Settings and chat appearance
```

## Building an Android APK (EAS Build)

The project is configured for EAS Build: `eas.json` has a **preview**
profile that produces an installable **APK** (not an app bundle), and
`app.json` already sets the Android package name
(`com.telegramclone.courseproject`), version code, app name, and icon.

Building the APK requires a free **Expo account** (create one at
https://expo.dev). Then, from the project folder:

```bash
npm install
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

The first build asks a few setup questions (accept the defaults; let EAS
generate the Android keystore). The build runs on Expo's servers and takes
several minutes. When it finishes, the terminal prints a download link —
open it on the Android phone, download the `.apk`, and install it (Android
may ask you to allow installing from that source). The installed app works
standalone, without Expo Go or a computer.

## Notes

- Appearance and language changes apply immediately to the whole app,
  including chat screens.
- Messages you send, groups you create, and channels you create exist only
  on the device for the current session; nothing is uploaded anywhere.
- Media photos and avatar pictures are local image files in `assets/`, so
  the app works fully offline after it has loaded once.
