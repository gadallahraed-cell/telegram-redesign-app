import React from 'react';
import { Pressable, StyleSheet, Text, View, type ImageSourcePropType } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppearance } from '../theme/AppearanceContext';
import { useLanguage } from '../i18n';
import { Avatar } from './Avatar';
import type { Chat } from '../data/mockData';

/** Custom app bar used on chat screens (avatar + title + subtitle). */
export function ChatHeader({
  title,
  subtitle,
  color,
  online,
  verified,
  image,
  onBack,
  onPressTitle,
}: {
  title: string;
  subtitle: string;
  color: string;
  online?: boolean;
  verified?: boolean;
  image?: ImageSourcePropType;
  onBack: () => void;
  onPressTitle?: () => void;
}) {
  const { colors, fs } = useAppearance();
  const { t, row, align, backIcon, marginStart } = useLanguage();
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        styles.header,
        { flexDirection: row, backgroundColor: colors.header, paddingTop: insets.top + 6 },
      ]}>
      <Pressable onPress={onBack} style={styles.headerButton} hitSlop={8} accessibilityLabel={t.back}>
        <Ionicons name={backIcon} size={24} color={colors.headerText} />
      </Pressable>
      <Pressable
        style={[styles.headerTitleArea, { flexDirection: row }]}
        onPress={onPressTitle}
        disabled={!onPressTitle}>
        <Avatar name={title} color={color} size={40} online={online} image={image} />
        <View style={[styles.headerTexts, marginStart(10)]}>
          <View style={[styles.titleRow, { flexDirection: row }]}>
            <Text
              numberOfLines={1}
              style={[styles.headerTitle, { color: colors.headerText, fontSize: fs(17), textAlign: align }]}>
              {title}
            </Text>
            {verified ? (
              <Ionicons
                name="checkmark-circle"
                size={16}
                color={colors.headerText}
                style={marginStart(4)}
              />
            ) : null}
          </View>
          <Text
            numberOfLines={1}
            style={[styles.headerSubtitle, { fontSize: fs(13), textAlign: align }]}>
            {subtitle}
          </Text>
        </View>
      </Pressable>
      <Pressable style={styles.headerButton} hitSlop={8} accessibilityLabel={t.call}>
        <Ionicons name="call-outline" size={22} color={colors.headerText} />
      </Pressable>
      <Pressable style={styles.headerButton} hitSlop={8} accessibilityLabel={t.moreOptions}>
        <Ionicons name="ellipsis-vertical" size={22} color={colors.headerText} />
      </Pressable>
    </View>
  );
}

/** One row in the chat list. */
export function ChatRow({ chat, onPress }: { chat: Chat; onPress: () => void }) {
  const { colors, fs } = useAppearance();
  const { t, row, align, marginStart, paddingStart, paddingEnd } = useLanguage();
  const timeLabel = chat.time === 'Yesterday' ? t.yesterday : chat.time;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chatRow,
        { flexDirection: row },
        paddingStart(12),
        pressed && { backgroundColor: colors.divider },
      ]}>
      <Avatar name={chat.title} color={chat.color} size={54} online={chat.online} image={chat.avatar} />
      <View
        style={[
          styles.chatRowBody,
          marginStart(12),
          paddingEnd(14),
          { borderBottomColor: colors.divider },
        ]}>
        <View style={[styles.chatRowTop, { flexDirection: row }]}>
          <View style={[styles.titleRow, { flexDirection: row }]}>
            <Text
              numberOfLines={1}
              style={[styles.chatTitle, { color: colors.text, fontSize: fs(16), textAlign: align }]}>
              {chat.title}
            </Text>
            {chat.verified ? (
              <Ionicons name="checkmark-circle" size={15} color={colors.accent} style={marginStart(4)} />
            ) : null}
            {chat.muted ? (
              <Ionicons name="volume-mute" size={15} color={colors.secondaryText} style={marginStart(4)} />
            ) : null}
          </View>
          <Text style={[styles.chatTime, marginStart(8), { color: colors.secondaryText, fontSize: fs(12) }]}>
            {timeLabel}
          </Text>
        </View>
        <View style={[styles.chatRowBottom, { flexDirection: row }]}>
          <Text
            numberOfLines={1}
            style={[styles.chatPreview, { color: colors.secondaryText, fontSize: fs(14), textAlign: align }]}>
            {chat.preview}
          </Text>
          {chat.unread ? (
            <View
              style={[
                styles.badge,
                marginStart(8),
                { backgroundColor: chat.muted ? colors.mutedBadge : colors.badge },
              ]}>
              <Text style={styles.badgeText}>{chat.unread}</Text>
            </View>
          ) : chat.pinned ? (
            <Ionicons name="pin" size={16} color={colors.secondaryText} style={[styles.pinIcon, marginStart(8)]} />
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

/** Generic settings/profile list row with an icon. */
export function ListRow({
  icon,
  iconColor,
  title,
  subtitle,
  right,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  onPress?: () => void;
}) {
  const { colors, fs } = useAppearance();
  const { row, align, marginStart } = useLanguage();
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.listRow,
        { flexDirection: row },
        pressed && onPress ? { backgroundColor: colors.divider } : null,
      ]}>
      <View style={[styles.listIcon, { backgroundColor: iconColor }]}>
        <Ionicons name={icon} size={20} color="#FFFFFF" />
      </View>
      <View style={[styles.listTexts, marginStart(14)]}>
        <Text style={[styles.listTitle, { color: colors.text, fontSize: fs(16), textAlign: align }]}>
          {title}
        </Text>
        {subtitle ? (
          <Text
            style={[styles.listSubtitle, { color: colors.secondaryText, fontSize: fs(13), textAlign: align }]}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {right}
    </Pressable>
  );
}

export function SectionHeader({ title }: { title: string }) {
  const { colors, fs } = useAppearance();
  const { align } = useLanguage();
  return (
    <Text
      style={[styles.sectionHeader, { color: colors.accent, fontSize: fs(14), textAlign: align }]}>
      {title}
    </Text>
  );
}

export function DateSeparator({ label }: { label?: string }) {
  const { fs } = useAppearance();
  const { t } = useLanguage();
  return (
    <View style={styles.dateWrap}>
      <View style={styles.datePill}>
        <Text style={[styles.dateText, { fontSize: fs(12) }]}>{label ?? t.today}</Text>
      </View>
    </View>
  );
}

export function EmptyState({ title, hint }: { title: string; hint?: string }) {
  const { colors, fs } = useAppearance();
  return (
    <View style={styles.emptyWrap}>
      <Ionicons name="search-outline" size={52} color={colors.secondaryText} />
      <Text style={[styles.emptyTitle, { color: colors.text, fontSize: fs(17) }]}>{title}</Text>
      {hint ? (
        <Text style={[styles.emptyHint, { color: colors.secondaryText, fontSize: fs(14) }]}>{hint}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    paddingHorizontal: 4,
    paddingBottom: 8,
  },
  headerButton: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center' },
  headerTitleArea: { flex: 1, alignItems: 'center', minWidth: 0 },
  headerTexts: { flex: 1, minWidth: 0 },
  titleRow: { alignItems: 'center', flexShrink: 1 },
  headerTitle: { fontWeight: '700', flexShrink: 1 },
  headerSubtitle: { color: 'rgba(255,255,255,0.85)', marginTop: 1 },
  chatRow: { alignItems: 'center' },
  chatRowBody: {
    flex: 1,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  chatRowTop: { alignItems: 'center', justifyContent: 'space-between' },
  chatTitle: { fontWeight: '700', flexShrink: 1 },
  chatTime: {},
  chatRowBottom: { alignItems: 'center', marginTop: 3 },
  chatPreview: { flex: 1 },
  badge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  badgeText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  pinIcon: { transform: [{ rotate: '45deg' }] },
  listRow: { alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10 },
  listIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listTexts: { flex: 1 },
  listTitle: {},
  listSubtitle: { marginTop: 1 },
  sectionHeader: { fontWeight: '700', paddingHorizontal: 16, paddingTop: 18, paddingBottom: 6 },
  dateWrap: { alignItems: 'center', marginVertical: 10 },
  datePill: {
    backgroundColor: 'rgba(0,0,0,0.28)',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  dateText: { color: '#FFFFFF', fontWeight: '600' },
  emptyWrap: { alignItems: 'center', paddingTop: 70, paddingHorizontal: 32 },
  emptyTitle: { fontWeight: '700', marginTop: 14 },
  emptyHint: { marginTop: 6, textAlign: 'center' },
});
