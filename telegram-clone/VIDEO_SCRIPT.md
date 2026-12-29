
# Telegram 20-Screen UI Redesign (React Native)

Welcome! This project is submitted by Raeed Jadallah (رائد إياد جمال جادالله), a front-end designer and Mobile Computing student at the Islamic University of Gaza. 120210874

## 1. Project Overview
This project recreates 20 Telegram UI screens using React Native (for Android/iOS emulation or device preview), following consistent visual styling, layout spacing, typography, and message bubbles, with AI-assisted development and local mock data (no real Telegram backend or background services).

## 2. Included Screens (1–20)
- Welcome — Telegram logo, short intro, and "Start Messaging" button opening the phone screen.
- Phone Number — Country selector, dial code, phone input, and Next button (updates dial code on country change; uses a mock phone number).
- Verification Code — Displays entered phone number, code inputs, edit-number option; a fixed demo verification code opens the chat list.
- Chats List — Avatar, name, message preview, timestamp, plus examples of pinned, unread, and muted chats; access to search, contacts, settings, and compose.
- Global Search — Filters local mock data by user type, groups results into chats and messages, and opens the matching chat on selection.
- Contacts — Alphabetical mock contacts with avatars, names, and status text; tapping opens a private chat.
- New Message — Opened from the compose button; shows New Group, New Channel, and Contacts linked to their respective screens.
- Private Chat — Incoming/outgoing bubbles, timestamps, read indicators, and sender labels; sending a message appends a bubble locally; header opens contact info.
- Contact Info — Selected contact's avatar, name, status, username, notification setting, back-to-chat action, and shared-media trigger.
- Shared Media — Three tabs (Media grid, Files list, Links previews); selecting a thumbnail opens the media viewer.
- Media Viewer — Full-size image with sender, date, optional caption, swipe/navigation across mock photos, and return to gallery.
- Group Chat — Multi-participant thread with distinct sender names/avatars/colors, date dividers, and sender labels; header opens group info.
- Group Info — Group avatar, name, description, member count, member list, sample admin, and access to shared media.
- New Group – Select Contacts — Searchable selectable contacts, selected count, and enabled Next button once at least one contact is chosen.
- New Group – Details — Placeholder avatar, name input, selected-members summary; Create opens the group chat and shows the entered name.
- Channel Feed — Channel title, subscriber count, sample broadcasts, text/image posts with timestamps, view counts, and reactions; header opens channel info.
- Channel Info — Channel avatar, name, description, sample public link, subscriber count, mute toggle, and return to feed.
- New Channel — Placeholder avatar, name input, description input, and Create button; uses the entered name in the feed and description in info.
- Settings — Current user avatar, name, mock phone, username; organized into labeled sections with a chat-appearance preview linking to Screen 20.
- Chat Appearance — Light/dark themes, accent colors, text-size control, and live chat preview updating immediately on change.

## 3. AI Usage & Code Review
- Include at least one reusable UI component built or refined with AI (for example, a reusable message bubble).
- Keep the actual AI prompt, output, and how you reviewed/adjusted it so you can show it in the video and README.md.