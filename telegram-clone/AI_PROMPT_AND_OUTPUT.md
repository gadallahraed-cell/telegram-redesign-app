# AI Prompt and Output — Reusable Message Bubble

The course brief requires using an AI tool during development, keeping at
least one real prompt and its output, comparing the result with the Telegram
reference, and explaining where the output was used and what was changed.
This file documents that for the reusable message bubble component.

## The prompt

> Build a reusable React Native TypeScript component called `MessageBubble`
> for a Telegram-style chat screen. It receives `text`, `time`, `outgoing`,
> an optional `read` flag, and an optional `senderName` and `senderColor`
> for group chats. Outgoing messages align to the right with a light green
> background and read ticks; incoming messages align to the left with a
> white background. In group chats, show the sender name in the sender's
> color above the message text. The time sits at the bottom-right inside
> the bubble and must never overlap the message text. Use theme colors from
> a context instead of hard-coded values so dark mode works, and scale the
> font size from the same context.

## The output

The AI produced a component with this structure (the final version is in
`src/components/MessageBubble.tsx`):

- A row that aligns the bubble to the right for outgoing messages and to
  the left for incoming messages.
- A rounded bubble (radius 14) with one corner tightened to radius 4 on
  the side facing the screen edge, matching Telegram's bubble shape.
- A maximum bubble width of 82% of the screen so long messages wrap instead
  of covering the full width.
- The sender name in bold, colored with `senderColor`, shown only for
  incoming group messages.
- The message text, followed by reserved blank space so the absolutely
  positioned time label at the bottom-right never covers the last words.
- The time in a small gray font, plus a single tick for sent and a double
  tick (green) for read on outgoing messages.
- Colors and font sizes read from the app's appearance context
  (`useAppearance()`), so the bubble follows light/dark theme, accent
  color, and text-size settings.

## Comparison with the Telegram reference

Checked side by side with Telegram on Android:

- Alignment, bubble corner shape, and maximum width match the reference.
- Outgoing bubble color in light mode matches Telegram's light green;
  incoming bubbles are white on the pale green chat background.
- Time and ticks sit inside the bottom-right of the bubble, as in Telegram.
- Group sender names are bold and individually colored, as in Telegram.
- One difference: Telegram's bubble tail is a small curved shape; this
  project approximates it with a tightened corner radius, which looks very
  close at phone size and keeps the code simple.

## Where it was used

`MessageBubble` is used in three places:

1. `src/screens/ChatScreens.tsx` — the private chat screen (screen 8).
2. `src/screens/ChatScreens.tsx` — the group chat screen (screen 12),
   where `senderName` and `senderColor` are passed.
3. `src/screens/SettingsScreens.tsx` — the live preview on the chat
   appearance screen (screen 20), so theme changes are visible instantly.

## What I changed and why

- **Theme integration:** the first output hard-coded colors such as
  `#EFFDDE`. I changed it to read colors from `useAppearance()` so dark
  mode, accent color, and text size apply to every bubble automatically.
- **Time overlap fix:** the first version placed the time over the text on
  short messages. I added reserved space at the end of the text so the
  time always has its own area.
- **Read ticks:** the first output used a text character for ticks. I
  replaced it with vector icons (`checkmark` / `checkmark-done` from
  `@expo/vector-icons`) so they render identically on Android and iOS.
- **Accessibility and typing:** added a typed props interface and kept the
  component free of navigation or data logic, so it can be reused in any
  chat screen by passing different props.
