import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Welcome: undefined;
  Phone: undefined;
  Verification: { phone: string };
  ChatList: undefined;
  Search: undefined;
  Contacts: undefined;
  NewMessage: undefined;
  PrivateChat: { contactId: string };
  ContactProfile: { contactId: string };
  SharedMedia: { title: string };
  MediaViewer: { index: number };
  GroupChat: { groupName?: string; memberIds?: string[] } | undefined;
  GroupInfo: { groupName?: string; memberIds?: string[] } | undefined;
  NewGroupPicker: undefined;
  NewGroupDetails: { memberIds: string[] };
  ChannelFeed: { channelName?: string; description?: string; isNew?: boolean } | undefined;
  ChannelInfo: { channelName?: string; description?: string; isNew?: boolean } | undefined;
  NewChannel: undefined;
  Settings: undefined;
  Appearance: undefined;
};

export type ScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;
