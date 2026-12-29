import React, { useRef, useState } from 'react';
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppearance } from '../theme/AppearanceContext';
import { Avatar } from '../components/Avatar';
import { Composer } from '../components/Composer';
import { MessageBubble } from '../components/MessageBubble';
import { ChatHeader, DateSeparator, ListRow, SectionHeader } from '../components/ui';
import {
  contactById,
  currentUser,
  groupAvatar,
  groupMembers,
  groupMessages,
  mediaItems,
  messagesForContact,
  sharedFiles,
  sharedLinks,
  type Message,
} from '../data/mockData';
import { useLanguage, statusLabel } from '../i18n';
import type { ScreenProps } from '../navigation/types';

function nowTime(): string {
  const date = new Date();
  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const suffix = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return `${hours}:${minutes} ${suffix}`;
}

function MessageList({ messages }: { messages: Message[] }) {
  const { colors, fs } = useAppearance();
  const { t } = useLanguage();
  const listRef = useRef<FlatList<Message>>(null);
  return (
    <FlatList
      ref={listRef}
      data={messages}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={<DateSeparator />}
      ListEmptyComponent={
        <Text style={[styles.emptyChatText, { color: colors.secondaryText, fontSize: fs(14) }]}>
          {t.noMessagesYet}
        </Text>
      }
      contentContainerStyle={styles.messageListContent}
      onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: false })}
      renderItem={({ item }) => (
        <MessageBubble
          text={item.text}
          time={item.time}
          outgoing={item.outgoing}
          read={item.read}
          senderName={item.senderName}
          senderColor={item.senderColor}
        />
      )}
    />
  );
}

/** Screen 8 — Private chat */
export function PrivateChatScreen({ navigation, route }: ScreenProps<'PrivateChat'>) {
  const { colors } = useAppearance();
  const { t } = useLanguage();
  const contact = contactById(route.params.contactId);
  const [messages, setMessages] = useState<Message[]>(() => messagesForContact(contact.id));

  const send = (text: string) => {
    setMessages((prev) => [
      ...prev,
      { id: `local-${Date.now()}`, text, time: nowTime(), outgoing: true, read: false },
    ]);
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.chatBackground }]}>
      <ChatHeader
        title={contact.name}
        subtitle={statusLabel(contact.status, t)}
        color={contact.color}
        online={contact.online}
        image={contact.avatar}
        onBack={() => navigation.goBack()}
        onPressTitle={() => navigation.navigate('ContactProfile', { contactId: contact.id })}
      />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <MessageList messages={messages} />
        <Composer onSend={send} />
      </KeyboardAvoidingView>
    </View>
  );
}

/** Screen 9 — Contact profile */
export function ContactProfileScreen({ navigation, route }: ScreenProps<'ContactProfile'>) {
  const { colors, fs } = useAppearance();
  const { t } = useLanguage();
  const contact = contactById(route.params.contactId);
  const [notificationsOn, setNotificationsOn] = useState(true);

  return (
    <ScrollView style={[styles.screen, { backgroundColor: colors.background }]}>
      <View style={styles.profileHeader}>
        <Avatar name={contact.name} color={contact.color} size={110} online={contact.online} image={contact.avatar} />
        <Text style={[styles.profileName, { color: colors.text, fontSize: fs(22) }]}>{contact.name}</Text>
        <Text style={{ color: contact.online ? colors.accent : colors.secondaryText, fontSize: fs(14) }}>
          {statusLabel(contact.status, t)}
        </Text>
      </View>

      <SectionHeader title={t.info} />
      <ListRow icon="call" iconColor="#0ACF83" title={contact.phone} subtitle={t.mobile} />
      <ListRow icon="at" iconColor="#2AABEE" title={contact.username} subtitle={t.username} />
      <ListRow
        icon="notifications"
        iconColor="#F59E0B"
        title={t.notifications}
        right={
          <Switch
            value={notificationsOn}
            onValueChange={setNotificationsOn}
            trackColor={{ true: colors.accent }}
          />
        }
      />

      <SectionHeader title={t.actions} />
      <ListRow
        icon="chatbubble"
        iconColor="#8774E1"
        title={t.sendMessage}
        onPress={() => navigation.navigate('PrivateChat', { contactId: contact.id })}
      />
      <ListRow
        icon="images"
        iconColor="#EE7AAE"
        title={t.sharedMedia}
        onPress={() => navigation.navigate('SharedMedia', { title: contact.name })}
      />
    </ScrollView>
  );
}

/** Screen 10 — Shared media with Media / Files / Links tabs */
export function SharedMediaScreen({ navigation }: ScreenProps<'SharedMedia'>) {
  const { colors, fs } = useAppearance();
  const { t, row, align, marginStart } = useLanguage();
  const { width } = useWindowDimensions();
  const [tab, setTab] = useState<'media' | 'files' | 'links'>('media');
  const thumbSize = Math.floor((width - 8) / 3);

  const tabs: { key: typeof tab; label: string }[] = [
    { key: 'media', label: t.media },
    { key: 'files', label: t.files },
    { key: 'links', label: t.links },
  ];

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <View style={[styles.tabBar, { flexDirection: row, borderBottomColor: colors.divider }]}>
        {tabs.map((item) => {
          const active = tab === item.key;
          return (
            <Pressable key={item.key} style={styles.tab} onPress={() => setTab(item.key)}>
              <Text
                style={[
                  styles.tabLabel,
                  {
                    color: active ? colors.accent : colors.secondaryText,
                    fontSize: fs(15),
                  },
                ]}>
                {item.label}
              </Text>
              <View
                style={[
                  styles.tabIndicator,
                  { backgroundColor: active ? colors.accent : 'transparent' },
                ]}
              />
            </Pressable>
          );
        })}
      </View>

      {tab === 'media' ? (
        <FlatList
          key="media"
          data={mediaItems}
          keyExtractor={(item) => item.id}
          numColumns={3}
          contentContainerStyle={styles.mediaGrid}
          renderItem={({ item, index }) => (
            <Pressable onPress={() => navigation.navigate('MediaViewer', { index })}>
              <Image
                source={item.image}
                style={{ width: thumbSize, height: thumbSize, margin: 1 }}
                resizeMode="cover"
                accessibilityLabel={item.caption}
              />
            </Pressable>
          )}
        />
      ) : tab === 'files' ? (
        <FlatList
          key="files"
          data={sharedFiles}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={[styles.fileRow, { flexDirection: row }]}>
              <View style={[styles.fileIcon, { backgroundColor: colors.accent }]}>
                <Ionicons name="document-text" size={24} color="#FFFFFF" />
              </View>
              <View style={[styles.fileTexts, marginStart(14)]}>
                <Text numberOfLines={1} style={[styles.fileName, { color: colors.text, fontSize: fs(15), textAlign: align }]}>
                  {item.name}
                </Text>
                <Text style={{ color: colors.secondaryText, fontSize: fs(13), textAlign: align }}>
                  {item.size} · {item.date}
                </Text>
              </View>
            </View>
          )}
        />
      ) : (
        <FlatList
          key="links"
          data={sharedLinks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={[styles.linkRow, { flexDirection: row }]}>
              <View style={[styles.linkBar, { backgroundColor: colors.accent }]} />
              <View style={[styles.fileTexts, marginStart(14)]}>
                <Text style={[styles.fileName, { color: colors.text, fontSize: fs(15), textAlign: align }]}>{item.title}</Text>
                <Text style={{ color: colors.secondaryText, fontSize: fs(13), marginTop: 2, textAlign: align }}>
                  {item.description}
                </Text>
                <Text style={{ color: colors.accent, fontSize: fs(13), marginTop: 3, textAlign: align }}>{item.url}</Text>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

/** Screen 11 — Media viewer */
export function MediaViewerScreen({ navigation, route }: ScreenProps<'MediaViewer'>) {
  const { fs } = useAppearance();
  const { t, row, align, backIcon, isRTL, marginStart, marginEnd } = useLanguage();
  const insets = useSafeAreaInsets();
  const [index, setIndex] = useState(route.params.index);
  const item = mediaItems[index];

  return (
    <View style={styles.viewerScreen}>
      <View style={[styles.viewerHeader, { flexDirection: row, paddingTop: insets.top + 6 }]}>
        <Pressable style={styles.viewerButton} onPress={() => navigation.goBack()} accessibilityLabel={t.back}>
          <Ionicons name={backIcon} size={24} color="#FFFFFF" />
        </Pressable>
        <View style={[styles.viewerHeaderTexts, marginStart(4)]}>
          <Text numberOfLines={1} style={[styles.viewerTitle, { fontSize: fs(16), textAlign: align }]}>{item.sender}</Text>
          <Text style={[styles.viewerSubtitle, { fontSize: fs(13), textAlign: align }]}>{item.date}</Text>
        </View>
        <Text style={[styles.viewerCounter, marginEnd(14)]}>
          {index + 1} / {mediaItems.length}
        </Text>
      </View>

      <View style={[styles.viewerBody, { flexDirection: row }]}>
        <Pressable
          style={styles.viewerNav}
          disabled={index === 0}
          onPress={() => setIndex((i) => Math.max(0, i - 1))}
          accessibilityLabel={t.previousPhoto}>
          <Ionicons name={isRTL ? 'chevron-forward' : 'chevron-back'} size={34} color={index === 0 ? '#555555' : '#FFFFFF'} />
        </Pressable>
        <Image source={item.image} style={styles.viewerImage} resizeMode="contain" accessibilityLabel={item.caption} />
        <Pressable
          style={styles.viewerNav}
          disabled={index === mediaItems.length - 1}
          onPress={() => setIndex((i) => Math.min(mediaItems.length - 1, i + 1))}
          accessibilityLabel={t.nextPhoto}>
          <Ionicons
            name={isRTL ? 'chevron-back' : 'chevron-forward'}
            size={34}
            color={index === mediaItems.length - 1 ? '#555555' : '#FFFFFF'}
          />
        </Pressable>
      </View>

      <Text style={[styles.viewerCaption, { fontSize: fs(15), paddingBottom: Math.max(insets.bottom, 16) }]}>
        {item.caption}
      </Text>
    </View>
  );
}

/** Screen 12 — Group chat */
export function GroupChatScreen({ navigation, route }: ScreenProps<'GroupChat'>) {
  const { colors } = useAppearance();
  const { t } = useLanguage();
  const groupName = route.params?.groupName ?? 'Mobile Dev Course';
  const memberIds = route.params?.memberIds;
  const memberCount = memberIds ? memberIds.length + 1 : groupMembers.length + 1;
  const onlineCount = memberIds
    ? memberIds.filter((id) => contactById(id).online).length + 1
    : 3;
  const [messages, setMessages] = useState<Message[]>(memberIds ? [] : groupMessages);

  const send = (text: string) => {
    setMessages((prev) => [
      ...prev,
      { id: `local-${Date.now()}`, text, time: nowTime(), outgoing: true, read: false },
    ]);
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.chatBackground }]}>
      <ChatHeader
        title={groupName}
        subtitle={`${memberCount} ${t.members}, ${onlineCount} ${t.online}`}
        color="#8774E1"
        image={memberIds ? undefined : groupAvatar}
        onBack={() => navigation.goBack()}
        onPressTitle={() => navigation.navigate('GroupInfo', { groupName, memberIds })}
      />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <MessageList messages={messages} />
        <Composer onSend={send} />
      </KeyboardAvoidingView>
    </View>
  );
}

/** Screen 13 — Group info */
export function GroupInfoScreen({ navigation, route }: ScreenProps<'GroupInfo'>) {
  const { colors, fs } = useAppearance();
  const { t, row, align, marginStart } = useLanguage();
  const groupName = route.params?.groupName ?? 'Mobile Dev Course';
  const memberIds = route.params?.memberIds;
  const members = memberIds ? memberIds.map(contactById) : groupMembers;
  const [notificationsOn, setNotificationsOn] = useState(true);

  return (
    <ScrollView style={[styles.screen, { backgroundColor: colors.background }]}>
      <View style={styles.profileHeader}>
        <Avatar name={groupName} color="#8774E1" size={110} image={memberIds ? undefined : groupAvatar} />
        <Text style={[styles.profileName, { color: colors.text, fontSize: fs(22) }]}>{groupName}</Text>
        <Text style={{ color: colors.secondaryText, fontSize: fs(14) }}>
          {members.length + 1} {t.members}
        </Text>
      </View>

      <SectionHeader title={t.info} />
      <ListRow
        icon="information-circle"
        iconColor="#2AABEE"
        title={t.groupDescription}
        subtitle={t.description}
      />
      <ListRow
        icon="notifications"
        iconColor="#F59E0B"
        title={t.notifications}
        right={
          <Switch
            value={notificationsOn}
            onValueChange={setNotificationsOn}
            trackColor={{ true: colors.accent }}
          />
        }
      />
      <ListRow
        icon="images"
        iconColor="#EE7AAE"
        title={t.sharedMedia}
        onPress={() => navigation.navigate('SharedMedia', { title: groupName })}
      />

      <SectionHeader title={`${members.length + 1} ${t.members}`} />
      <View style={[styles.memberRow, { flexDirection: row }]}>
        <Avatar name={currentUser.name} color={currentUser.color} size={46} online image={currentUser.avatar} />
        <View style={[styles.memberTexts, marginStart(14)]}>
          <Text style={[styles.memberName, { color: colors.text, fontSize: fs(15), textAlign: align }]}>{currentUser.name}</Text>
          <Text style={{ color: colors.accent, fontSize: fs(13), textAlign: align }}>{t.online}</Text>
        </View>
        <Text style={{ color: colors.secondaryText, fontSize: fs(13) }}>{t.admin}</Text>
      </View>
      {members.map((member) => (
        <Pressable
          key={member.id}
          style={[styles.memberRow, { flexDirection: row }]}
          onPress={() => navigation.navigate('PrivateChat', { contactId: member.id })}>
          <Avatar name={member.name} color={member.color} size={46} online={member.online} image={member.avatar} />
          <View style={[styles.memberTexts, marginStart(14)]}>
            <Text style={[styles.memberName, { color: colors.text, fontSize: fs(15), textAlign: align }]}>{member.name}</Text>
            <Text style={{ color: member.online ? colors.accent : colors.secondaryText, fontSize: fs(13), textAlign: align }}>
              {statusLabel(member.status, t)}
            </Text>
          </View>
        </Pressable>
      ))}
      <View style={{ height: 28 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  flex: { flex: 1 },
  messageListContent: { paddingVertical: 10, flexGrow: 1 },
  emptyChatText: { textAlign: 'center', marginTop: 24 },
  profileHeader: { alignItems: 'center', paddingTop: 28, paddingBottom: 10, paddingHorizontal: 24 },
  profileName: { fontWeight: '700', marginTop: 16, textAlign: 'center' },
  tabBar: { borderBottomWidth: StyleSheet.hairlineWidth },
  tab: { flex: 1, alignItems: 'center', paddingTop: 12 },
  tabLabel: { fontWeight: '700', textTransform: 'uppercase' },
  tabIndicator: { height: 3, alignSelf: 'stretch', marginTop: 10, borderRadius: 2 },
  mediaGrid: { padding: 1 },
  fileRow: { alignItems: 'center', paddingHorizontal: 16, paddingVertical: 11 },
  fileIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fileTexts: { flex: 1 },
  fileName: { fontWeight: '600' },
  linkRow: { paddingHorizontal: 16, paddingVertical: 12 },
  linkBar: { width: 3, borderRadius: 2 },
  viewerScreen: { flex: 1, backgroundColor: '#000000' },
  viewerHeader: { alignItems: 'center', paddingHorizontal: 4, paddingBottom: 8 },
  viewerButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  viewerHeaderTexts: { flex: 1 },
  viewerTitle: { color: '#FFFFFF', fontWeight: '700' },
  viewerSubtitle: { color: '#AAAAAA', marginTop: 1 },
  viewerCounter: { color: '#AAAAAA' },
  viewerBody: { flex: 1, alignItems: 'center' },
  viewerNav: { width: 44, height: 80, alignItems: 'center', justifyContent: 'center' },
  viewerImage: { flex: 1, height: '100%' },
  viewerCaption: { color: '#FFFFFF', textAlign: 'center', paddingTop: 12, paddingHorizontal: 24 },
  memberRow: { alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8 },
  memberTexts: { flex: 1 },
  memberName: { fontWeight: '600' },
});
