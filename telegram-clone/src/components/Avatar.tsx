import React from 'react';
import { Image, StyleSheet, Text, View, type ImageSourcePropType } from 'react-native';
import { useAppearance } from '../theme/AppearanceContext';
import { useLanguage } from '../i18n';

interface AvatarProps {
  name: string;
  color: string;
  size?: number;
  online?: boolean;
  /** Local dummy profile image; falls back to colored initials. */
  image?: ImageSourcePropType;
}

/**
 * Round profile picture. Shows the local dummy image when one is set,
 * otherwise a colored circle with initials, like Telegram's fallback.
 */
export function Avatar({ name, color, size = 52, online = false, image }: AvatarProps) {
  const { colors } = useAppearance();
  const { isRTL } = useLanguage();
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  return (
    <View style={{ width: size, height: size }}>
      {image ? (
        <Image
          source={image}
          style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color }}
          resizeMode="cover"
          accessibilityLabel={name}
        />
      ) : (
        <View
          style={[
            styles.circle,
            { width: size, height: size, borderRadius: size / 2, backgroundColor: color },
          ]}>
          <Text style={[styles.initials, { fontSize: size * 0.38 }]}>{initials}</Text>
        </View>
      )}
      {online ? (
        <View
          style={[
            styles.onlineDot,
            isRTL ? { left: 1 } : { right: 1 },
            { backgroundColor: '#0ACF83', borderColor: colors.background },
          ]}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { alignItems: 'center', justifyContent: 'center' },
  initials: { color: '#FFFFFF', fontWeight: '600' },
  onlineDot: {
    position: 'absolute',
    bottom: 1,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
  },
});
