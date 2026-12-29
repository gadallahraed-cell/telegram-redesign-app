import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ACCENT_COLORS, useAppearance, type TextSize, type ThemeMode } from '../theme/AppearanceContext';
import { Avatar } from '../components/Avatar';
import { MessageBubble } from '../components/MessageBubble';
import { ListRow, SectionHeader } from '../components/ui';
import { currentUser } from '../data/mockData';
import { useLanguage, type Language } from '../i18n';
import type { ScreenProps } from '../navigation/types';

/** Screen 19 — Settings */
export function SettingsScreen({ navigation }: ScreenProps<'Settings'>) {
  const { colors, fs, mode } = useAppearance();
  const { t, row, align, chevronForward, language, setLanguage } = useLanguage();
  const [notificationsOn, setNotificationsOn] = useState(true);
  const [languageOpen, setLanguageOpen] = useState(false);

  const languageOptions: { key: Language; label: string }[] = [
    { key: 'en', label: t.english },
    { key: 'ar', label: t.arabic },
  ];

  return (
    <ScrollView style={[styles.screen, { backgroundColor: colors.background }]}>
      <View style={styles.profileHeader}>
        <Avatar name={currentUser.name} color={currentUser.color} size={92} image={currentUser.avatar} />
        <Text style={[styles.profileName, { color: colors.text, fontSize: fs(21) }]}>{currentUser.name}</Text>
        <Text style={{ color: colors.accent, fontSize: fs(14) }}>{t.online}</Text>
      </View>

      <SectionHeader title={t.info} />
      <ListRow icon="call" iconColor="#0ACF83" title={currentUser.phone} subtitle={t.mobile} />
      <ListRow icon="at" iconColor="#2AABEE" title={currentUser.username} subtitle={t.username} />

      <SectionHeader title={t.settings} />
      <ListRow
        icon="notifications"
        iconColor="#F59E0B"
        title={t.notificationsAndSounds}
        right={
          <Switch
            value={notificationsOn}
            onValueChange={setNotificationsOn}
            trackColor={{ true: colors.accent }}
          />
        }
      />
      <ListRow
        icon="color-palette"
        iconColor="#8774E1"
        title={t.appearance}
        subtitle={mode === 'dark' ? t.dark : t.light}
        right={<Ionicons name={chevronForward} size={20} color={colors.secondaryText} />}
        onPress={() => navigation.navigate('Appearance')}
      />
      <ListRow icon="lock-closed" iconColor="#707579" title={t.privacyAndSecurity} />
      <ListRow icon="folder" iconColor="#65AADD" title={t.dataAndStorage} />
      <ListRow
        icon="globe"
        iconColor="#EE7AAE"
        title={t.language}
        subtitle={language === 'ar' ? t.arabic : t.english}
        right={<Ionicons name={chevronForward} size={20} color={colors.secondaryText} />}
        onPress={() => setLanguageOpen(true)}
      />

      <SectionHeader title={t.help} />
      <ListRow icon="help-circle" iconColor="#2AABEE" title={t.telegramFeatures} />
      <ListRow icon="information-circle" iconColor="#0ACF83" title={t.about} subtitle={t.aboutSubtitle} />
      <View style={{ height: 28 }} />

      <Modal
        visible={languageOpen}
        animationType="slide"
        onRequestClose={() => setLanguageOpen(false)}>
        <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
          <View style={[styles.modalHeader, { flexDirection: row }]}>
            <Pressable onPress={() => setLanguageOpen(false)} hitSlop={8} accessibilityLabel={t.close}>
              <Ionicons name="close" size={26} color={colors.text} />
            </Pressable>
            <Text style={[styles.modalTitle, { color: colors.text, fontSize: fs(18) }]}>{t.language}</Text>
            <View style={{ width: 26 }} />
          </View>
          {languageOptions.map((option) => {
            const active = language === option.key;
            return (
              <Pressable
                key={option.key}
                style={[styles.languageRow, { flexDirection: row }]}
                onPress={() => {
                  setLanguage(option.key);
                  setLanguageOpen(false);
                }}>
                <Text
                  style={{
                    color: colors.text,
                    fontSize: fs(17),
                    fontWeight: active ? '700' : '400',
                    textAlign: align,
                  }}>
                  {option.label}
                </Text>
                {active ? <Ionicons name="checkmark" size={24} color={colors.accent} /> : null}
              </Pressable>
            );
          })}
        </SafeAreaView>
      </Modal>
    </ScrollView>
  );
}

/** Screen 20 — Chat appearance */
export function AppearanceScreen(_props: ScreenProps<'Appearance'>) {
  const { colors, fs, mode, accent, textSize, setMode, setAccent, setTextSize } = useAppearance();
  const { t, row, align, isRTL } = useLanguage();

  const themeOptions: { key: ThemeMode; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
    { key: 'light', label: t.light, icon: 'sunny' },
    { key: 'dark', label: t.dark, icon: 'moon' },
  ];
  const sizeOptions: { key: TextSize; label: string }[] = [
    { key: 'small', label: t.small },
    { key: 'default', label: t.defaultSize },
    { key: 'large', label: t.large },
  ];

  return (
    <ScrollView style={[styles.screen, { backgroundColor: colors.background }]}>
      <SectionHeader title={t.preview} />
      <View style={[styles.previewBox, { backgroundColor: colors.chatBackground }]}>
        <MessageBubble
          text={t.previewIncoming1}
          time="10:24 AM"
          outgoing={false}
          senderName="Ahmed Samy"
          senderColor="#E17076"
        />
        <MessageBubble text={t.previewOutgoing} time="10:25 AM" outgoing read />
        <MessageBubble text={t.previewIncoming2} time="10:26 AM" outgoing={false} />
      </View>

      <SectionHeader title={t.theme} />
      <View style={[styles.optionRow, { flexDirection: row }]}>
        {themeOptions.map((option) => {
          const active = mode === option.key;
          return (
            <Pressable
              key={option.key}
              style={[
                styles.themeOption,
                {
                  borderColor: active ? colors.accent : colors.divider,
                  backgroundColor: option.key === 'dark' ? '#17212B' : '#FFFFFF',
                },
              ]}
              onPress={() => setMode(option.key)}>
              <Ionicons name={option.icon} size={26} color={option.key === 'dark' ? '#FFFFFF' : '#F59E0B'} />
              <Text
                style={{
                  color: option.key === 'dark' ? '#FFFFFF' : '#000000',
                  fontSize: fs(15),
                  fontWeight: '600',
                  marginTop: 8,
                }}>
                {option.label}
              </Text>
              {active ? (
                <Ionicons
                  name="checkmark-circle"
                  size={22}
                  color={colors.accent}
                  style={[styles.optionCheck, isRTL ? { left: 8 } : { right: 8 }]}
                />
              ) : null}
            </Pressable>
          );
        })}
      </View>

      <SectionHeader title={t.accentColor} />
      <View style={[styles.accentRow, { flexDirection: row }]}>
        {ACCENT_COLORS.map((color) => {
          const active = accent === color;
          return (
            <Pressable
              key={color}
              style={[styles.accentCircle, { backgroundColor: color }]}
              onPress={() => setAccent(color)}
              accessibilityLabel={`${t.accentColor} ${color}`}>
              {active ? <Ionicons name="checkmark" size={24} color="#FFFFFF" /> : null}
            </Pressable>
          );
        })}
      </View>

      <SectionHeader title={t.textSize} />
      <View style={[styles.segmented, { flexDirection: row, backgroundColor: colors.divider }]}>
        {sizeOptions.map((option) => {
          const active = textSize === option.key;
          return (
            <Pressable
              key={option.key}
              style={[
                styles.segment,
                active && { backgroundColor: colors.accent },
              ]}
              onPress={() => setTextSize(option.key)}>
              <Text
                style={{
                  color: active ? '#FFFFFF' : colors.text,
                  fontSize: fs(14),
                  fontWeight: '600',
                }}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <Text style={[styles.note, { color: colors.secondaryText, fontSize: fs(13), textAlign: align }]}>
        {t.appearanceNote}
      </Text>
      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  modalHeader: {
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  modalTitle: { fontWeight: '700' },
  languageRow: {
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  profileHeader: { alignItems: 'center', paddingTop: 26, paddingBottom: 8, paddingHorizontal: 24 },
  profileName: { fontWeight: '700', marginTop: 14 },
  previewBox: { marginHorizontal: 16, borderRadius: 16, paddingVertical: 14, overflow: 'hidden' },
  optionRow: { gap: 14, paddingHorizontal: 16 },
  themeOption: {
    flex: 1,
    height: 104,
    borderRadius: 16,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionCheck: { position: 'absolute', top: 8 },
  accentRow: { flexWrap: 'wrap', gap: 14, paddingHorizontal: 16 },
  accentCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmented: {
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 4,
  },
  segment: {
    flex: 1,
    height: 40,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  note: { paddingHorizontal: 16, marginTop: 14 },
});
