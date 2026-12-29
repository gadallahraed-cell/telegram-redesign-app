import React, { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppearance } from '../theme/AppearanceContext';
import { useLanguage } from '../i18n';

interface ComposerProps {
  onSend: (text: string) => void;
  placeholder?: string;
}

/** Message input bar with attachment, emoji, and send/mic buttons. */
export function Composer({ onSend, placeholder }: ComposerProps) {
  const { colors, fs } = useAppearance();
  const { t, row, align, isRTL, marginStart } = useLanguage();
  const insets = useSafeAreaInsets();
  const [value, setValue] = useState('');
  const canSend = value.trim().length > 0;

  const handleSend = () => {
    if (!canSend) return;
    onSend(value.trim());
    setValue('');
  };

  return (
    <View
      style={[
        styles.container,
        {
          flexDirection: row,
          backgroundColor: colors.surface,
          borderTopColor: colors.divider,
          paddingBottom: Math.max(insets.bottom, 8),
        },
      ]}>
      <Pressable style={styles.iconButton} hitSlop={6} accessibilityLabel={t.emoji}>
        <Ionicons name="happy-outline" size={26} color={colors.secondaryText} />
      </Pressable>
      <TextInput
        style={[styles.input, { color: colors.text, fontSize: fs(16), textAlign: align }]}
        placeholder={placeholder ?? t.message}
        placeholderTextColor={colors.secondaryText}
        value={value}
        onChangeText={setValue}
        multiline
        returnKeyType="send"
        onSubmitEditing={handleSend}
      />
      <Pressable style={styles.iconButton} hitSlop={6} accessibilityLabel={t.attachFile}>
        <Ionicons name="attach" size={26} color={colors.secondaryText} style={styles.attachIcon} />
      </Pressable>
      {canSend ? (
        <Pressable
          style={[styles.sendButton, marginStart(2), { backgroundColor: colors.accent }]}
          onPress={handleSend}
          accessibilityLabel={t.sendMessage}>
          <Ionicons
            name="send"
            size={20}
            color="#FFFFFF"
            style={isRTL ? { transform: [{ scaleX: -1 }] } : undefined}
          />
        </Pressable>
      ) : (
        <Pressable style={styles.iconButton} hitSlop={6} accessibilityLabel={t.voiceMessage}>
          <Ionicons name="mic-outline" size={26} color={colors.secondaryText} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-end',
    paddingHorizontal: 6,
    paddingTop: 6,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  iconButton: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center' },
  attachIcon: { transform: [{ rotate: '-45deg' }] },
  input: { flex: 1, maxHeight: 110, paddingVertical: 10, paddingHorizontal: 4 },
  sendButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
