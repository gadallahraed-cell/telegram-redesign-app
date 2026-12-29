import React, { useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useAppearance } from '../theme/AppearanceContext';
import { countries, type Country } from '../data/mockData';
import { useLanguage } from '../i18n';
import type { ScreenProps } from '../navigation/types';

/** Screen 1 — Welcome */
export function WelcomeScreen({ navigation }: ScreenProps<'Welcome'>) {
  const { colors, fs, mode } = useAppearance();
  const { t } = useLanguage();
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      <View style={styles.welcomeBody}>
        <View style={[styles.logoCircle, { backgroundColor: colors.accent }]}>
          <Ionicons name="paper-plane" size={72} color="#FFFFFF" style={styles.logoIcon} />
        </View>
        <Text style={[styles.welcomeTitle, { color: colors.text, fontSize: fs(30) }]}>
          {t.welcomeTitle}
        </Text>
        <Text style={[styles.welcomeText, { color: colors.secondaryText, fontSize: fs(16) }]}>
          {t.welcomeText}
        </Text>
      </View>
      <Pressable
        style={[styles.primaryButton, { backgroundColor: colors.accent }]}
        onPress={() => navigation.navigate('Phone')}>
        <Text style={[styles.primaryButtonText, { fontSize: fs(16) }]}>{t.startMessaging}</Text>
      </Pressable>
    </SafeAreaView>
  );
}

/** Screen 2 — Phone number with country selector */
export function PhoneScreen({ navigation }: ScreenProps<'Phone'>) {
  const { colors, fs, mode } = useAppearance();
  const { t, row, align, language } = useLanguage();
  const [country, setCountry] = useState<Country>(countries[0]);
  const [number, setNumber] = useState('59 123 4567');
  const [pickerOpen, setPickerOpen] = useState(false);
  const canContinue = number.replace(/\D/g, '').length >= 7;

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.formBody}>
          <Text style={[styles.formTitle, { color: colors.text, fontSize: fs(22) }]}>{t.yourPhone}</Text>
          <Text style={[styles.formHint, { color: colors.secondaryText, fontSize: fs(15) }]}>
            {t.phoneHint}
          </Text>

          <Pressable
            style={[styles.field, { flexDirection: row, borderBottomColor: colors.accent }]}
            onPress={() => setPickerOpen(true)}>
            <Text style={[styles.fieldText, { color: colors.text, fontSize: fs(17), textAlign: align }]}>
              {country.flag}  {language === 'ar' ? country.nameAr : country.name}
            </Text>
            <Ionicons name="chevron-down" size={20} color={colors.secondaryText} />
          </Pressable>

          <View style={styles.phoneRow}>
            <View style={[styles.dialCodeBox, { borderBottomColor: colors.accent }]}>
              <Text style={[styles.fieldText, { color: colors.text, fontSize: fs(17) }]}>{country.dialCode}</Text>
            </View>
            <TextInput
              style={[
                styles.phoneInput,
                { color: colors.text, borderBottomColor: colors.accent, fontSize: fs(17) },
              ]}
              value={number}
              onChangeText={setNumber}
              keyboardType="phone-pad"
              placeholder={t.phoneNumber}
              placeholderTextColor={colors.secondaryText}
              autoFocus
            />
          </View>
        </View>

        <Pressable
          disabled={!canContinue}
          style={[
            styles.primaryButton,
            { backgroundColor: colors.accent, opacity: canContinue ? 1 : 0.45 },
          ]}
          onPress={() =>
            navigation.navigate('Verification', { phone: `${country.dialCode} ${number.trim()}` })
          }>
          <Text style={[styles.primaryButtonText, { fontSize: fs(16) }]}>{t.continue}</Text>
        </Pressable>
      </KeyboardAvoidingView>

      <Modal visible={pickerOpen} animationType="slide" onRequestClose={() => setPickerOpen(false)}>
        <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
          <View style={[styles.modalHeader, { flexDirection: row }]}>
            <Pressable onPress={() => setPickerOpen(false)} hitSlop={8} accessibilityLabel={t.close}>
              <Ionicons name="close" size={26} color={colors.text} />
            </Pressable>
            <Text style={[styles.modalTitle, { color: colors.text, fontSize: fs(18) }]}>{t.country}</Text>
            <View style={{ width: 26 }} />
          </View>
          <FlatList
            data={countries}
            keyExtractor={(item) => item.name}
            renderItem={({ item }) => (
              <Pressable
                style={[styles.countryRow, { flexDirection: row }]}
                onPress={() => {
                  setCountry(item);
                  setPickerOpen(false);
                }}>
                <Text style={[styles.fieldText, { color: colors.text, fontSize: fs(16), textAlign: align }]}>
                  {item.flag}  {language === 'ar' ? item.nameAr : item.name}
                </Text>
                <Text style={{ color: colors.secondaryText, fontSize: fs(16) }}>{item.dialCode}</Text>
              </Pressable>
            )}
          />
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

/** Screen 3 — Verification code */
export function VerificationScreen({ navigation, route }: ScreenProps<'Verification'>) {
  const { colors, fs, mode } = useAppearance();
  const { t } = useLanguage();
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '']);
  const [error, setError] = useState(false);
  const inputs = useRef<Array<{ focus: () => void } | null>>([]);

  const handleChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[index] = digit;
    setDigits(next);
    setError(false);
    if (digit && index < 4) inputs.current[index + 1]?.focus();
    if (next.every((d) => d !== '')) {
      if (next.join('') === t.demoCode) {
        navigation.reset({ index: 0, routes: [{ name: 'ChatList' }] });
      } else {
        setError(true);
      }
    }
  };

  const handleKeyPress = (index: number, key: string) => {
    if (key === 'Backspace' && !digits[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.formBody}>
          <Text style={[styles.formTitle, { color: colors.text, fontSize: fs(22) }]}>{route.params.phone}</Text>
          <Text style={[styles.formHint, { color: colors.secondaryText, fontSize: fs(15) }]}>
            {t.codeHint}
          </Text>

          <View style={styles.codeRow}>
            {digits.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => {
                  inputs.current[index] = ref;
                }}
                style={[
                  styles.codeBox,
                  {
                    color: colors.text,
                    borderColor: error ? colors.danger : colors.accent,
                    fontSize: fs(24),
                  },
                ]}
                value={digit}
                onChangeText={(value) => handleChange(index, value)}
                onKeyPress={({ nativeEvent }) => handleKeyPress(index, nativeEvent.key)}
                keyboardType="number-pad"
                maxLength={1}
                textAlign="center"
                autoFocus={index === 0}
                accessibilityLabel={`${t.enterCode} ${index + 1}`}
              />
            ))}
          </View>

          {error ? (
            <Text style={[styles.errorText, { color: colors.danger, fontSize: fs(14) }]}>
              {t.invalidCode}
            </Text>
          ) : null}

          <Pressable onPress={() => navigation.goBack()} style={styles.wrongNumber} hitSlop={8}>
            <Text style={{ color: colors.accent, fontSize: fs(15), fontWeight: '600' }}>
              {t.wrongNumber}
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  flex: { flex: 1 },
  welcomeBody: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 36 },
  logoCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoIcon: { marginLeft: -10 },
  welcomeTitle: { fontWeight: '700', marginTop: 28 },
  welcomeText: { textAlign: 'center', marginTop: 14, lineHeight: 23 },
  primaryButton: {
    marginHorizontal: 20,
    marginBottom: 24,
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: { color: '#FFFFFF', fontWeight: '700', textTransform: 'uppercase' },
  formBody: { flex: 1, paddingHorizontal: 24, paddingTop: 36 },
  formTitle: { fontWeight: '700', textAlign: 'center' },
  formHint: { textAlign: 'center', marginTop: 12, lineHeight: 22 },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1.5,
    paddingVertical: 14,
    marginTop: 36,
  },
  fieldText: {},
  phoneRow: { flexDirection: 'row', marginTop: 10 },
  dialCodeBox: {
    borderBottomWidth: 1.5,
    paddingVertical: 14,
    paddingRight: 14,
    marginRight: 16,
    minWidth: 64,
    alignItems: 'center',
  },
  phoneInput: { flex: 1, borderBottomWidth: 1.5, paddingVertical: 14 },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  modalTitle: { fontWeight: '700' },
  countryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  codeRow: { flexDirection: 'row', justifyContent: 'center', gap: 12, marginTop: 40 },
  codeBox: {
    width: 52,
    height: 60,
    borderWidth: 1.5,
    borderRadius: 10,
    fontWeight: '700',
  },
  errorText: { textAlign: 'center', marginTop: 18 },
  wrongNumber: { alignItems: 'center', marginTop: 28 },
});
