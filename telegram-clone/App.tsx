import React from 'react';
import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { AppearanceProvider, useAppearance } from './src/theme/AppearanceContext';
import { LanguageProvider, useLanguage } from './src/i18n';
import type { RootStackParamList } from './src/navigation/types';
import { WelcomeScreen, PhoneScreen, VerificationScreen } from './src/screens/AuthScreens';
import {
  ChatListScreen,
  SearchScreen,
  ContactsScreen,
  NewMessageScreen,
} from './src/screens/MainScreens';
import {
  PrivateChatScreen,
  ContactProfileScreen,
  SharedMediaScreen,
  MediaViewerScreen,
  GroupChatScreen,
  GroupInfoScreen,
} from './src/screens/ChatScreens';
import {
  NewGroupPickerScreen,
  NewGroupDetailsScreen,
  ChannelFeedScreen,
  ChannelInfoScreen,
  NewChannelScreen,
} from './src/screens/CreateScreens';
import { SettingsScreen, AppearanceScreen } from './src/screens/SettingsScreens';

const Stack = createNativeStackNavigator<RootStackParamList>();

function RootNavigator() {
  const { colors, mode } = useAppearance();
  const { t, isRTL, backIcon } = useLanguage();

  // Custom back button so the arrow flips direction in Arabic (RTL).
  // In RTL it sits on the right side of the header, like Telegram.
  const backButton = (navigation: { goBack: () => void }, tint: string) => (
    <Pressable
      onPress={() => navigation.goBack()}
      hitSlop={8}
      accessibilityLabel={t.back}
      style={{ width: 42, height: 42, alignItems: 'center', justifyContent: 'center' }}>
      <Ionicons name={backIcon} size={24} color={tint} />
    </Pressable>
  );

  const headerOptions = ({ navigation }: { navigation: { goBack: () => void } }) => ({
    headerStyle: { backgroundColor: colors.header },
    headerTintColor: colors.headerText,
    headerTitleStyle: { fontWeight: '700' as const },
    headerTitleAlign: (isRTL ? 'center' : 'left') as 'center' | 'left',
    headerShadowVisible: false,
    contentStyle: { backgroundColor: colors.background },
    headerLeft: isRTL ? () => null : () => backButton(navigation, colors.headerText),
    headerRight: isRTL ? () => backButton(navigation, colors.headerText) : undefined,
  });

  const plainHeaderOptions = ({ navigation }: { navigation: { goBack: () => void } }) => ({
    headerStyle: { backgroundColor: colors.background },
    headerTintColor: colors.accent,
    headerTitle: '',
    headerShadowVisible: false,
    contentStyle: { backgroundColor: colors.background },
    headerLeft: isRTL ? () => null : () => backButton(navigation, colors.accent),
    headerRight: isRTL ? () => backButton(navigation, colors.accent) : undefined,
  });

  const titled = (title: string) => (props: { navigation: { goBack: () => void } }) => ({
    ...headerOptions(props),
    title,
  });

  return (
    <>
      <StatusBar style="light" />
      <NavigationContainer theme={mode === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack.Navigator initialRouteName="Welcome">
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Phone" component={PhoneScreen} options={plainHeaderOptions} />
          <Stack.Screen name="Verification" component={VerificationScreen} options={plainHeaderOptions} />
          <Stack.Screen name="ChatList" component={ChatListScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Search" component={SearchScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Contacts" component={ContactsScreen} options={titled(t.contacts)} />
          <Stack.Screen name="NewMessage" component={NewMessageScreen} options={titled(t.newMessage)} />
          <Stack.Screen name="PrivateChat" component={PrivateChatScreen} options={{ headerShown: false }} />
          <Stack.Screen name="ContactProfile" component={ContactProfileScreen} options={titled(t.info)} />
          <Stack.Screen
            name="SharedMedia"
            component={SharedMediaScreen}
            options={({ navigation, route }) => ({ ...headerOptions({ navigation }), title: route.params.title })}
          />
          <Stack.Screen name="MediaViewer" component={MediaViewerScreen} options={{ headerShown: false }} />
          <Stack.Screen name="GroupChat" component={GroupChatScreen} options={{ headerShown: false }} />
          <Stack.Screen name="GroupInfo" component={GroupInfoScreen} options={titled(t.groupInfo)} />
          <Stack.Screen name="NewGroupPicker" component={NewGroupPickerScreen} options={titled(t.addMembers)} />
          <Stack.Screen name="NewGroupDetails" component={NewGroupDetailsScreen} options={titled(t.newGroup)} />
          <Stack.Screen name="ChannelFeed" component={ChannelFeedScreen} options={{ headerShown: false }} />
          <Stack.Screen name="ChannelInfo" component={ChannelInfoScreen} options={titled(t.channelInfo)} />
          <Stack.Screen name="NewChannel" component={NewChannelScreen} options={titled(t.newChannel)} />
          <Stack.Screen name="Settings" component={SettingsScreen} options={titled(t.settings)} />
          <Stack.Screen name="Appearance" component={AppearanceScreen} options={titled(t.appearance)} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppearanceProvider>
        <LanguageProvider>
          <RootNavigator />
        </LanguageProvider>
      </AppearanceProvider>
    </SafeAreaProvider>
  );
}
