import React, { useMemo, useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppearance } from '../theme/AppearanceContext';
import { Avatar } from '../components/Avatar';
import { ChatRow, EmptyState, ListRow, SectionHeader } from '../components/ui';
import { channelPosts, chats, contacts, currentUser, groupMessages, messagesForContact, type Chat } from '../data/mockData';
import { useLanguage, statusLabel } from '../i18n';
import type { ScreenProps } from '../navigation/types';

type ChatNavigation = {
  navigate: {
    (screen: 'PrivateChat', params: { contactId: string }): void;
    (screen: 'GroupChat'): void;
    (screen: 'ChannelFeed'): void;
  };
};

function openChat(navigation: ChatNavigation, chat: Chat) {
  if (chat.type === 'private' && chat.contactId) {
    navigation.navigate('PrivateChat', { contactId: chat.contactId });
  } else if (chat.type === 'group') {
    navigation.navigate('GroupChat');
  } else {
    navigation.navigate('ChannelFeed');
  }
}

/** Screen 4 — Chat list */
export function ChatListScreen({ navigation }: ScreenProps<'ChatList'>) {
  const { colors, fs } = useAppearance();
  const { t, row, align, backIcon, marginStart, endEdge, isRTL } = useLanguage();
  const insets = useSafeAreaInsets();
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (action: () => void) => {
    setMenuOpen(false);
    action();
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <View style={[styles.appBar, { flexDirection: row, backgroundColor: colors.header, paddingTop: insets.top + 6 }]}>
        <Pressable style={styles.appBarButton} onPress={() => setMenuOpen(true)} accessibilityLabel={t.menu}>
          <Ionicons name="menu" size={26} color={colors.headerText} />
        </Pressable>
        <Text style={[styles.appBarTitle, marginStart(6), { color: colors.headerText, fontSize: fs(20), textAlign: align }]}>{t.chats}</Text>
        <Pressable
          style={styles.appBarButton}
          onPress={() => navigation.navigate('Search')}
          accessibilityLabel={t.search}>
          <Ionicons name="search" size={24} color={colors.headerText} />
        </Pressable>
      </View>

      <FlatList
        data={chats}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ChatRow chat={item} onPress={() => openChat(navigation, item)} />}
        contentContainerStyle={{ paddingBottom: 96 }}
      />

      <Pressable
        style={[
          styles.fab,
          endEdge(18),
          { backgroundColor: colors.accent, bottom: Math.max(insets.bottom, 16) + 8 },
        ]}
        onPress={() => navigation.navigate('NewMessage')}
        accessibilityLabel={t.newMessage}>
        <Ionicons name="create-outline" size={26} color="#FFFFFF" />
      </Pressable>

      <Modal visible={menuOpen} transparent animationType="fade" onRequestClose={() => setMenuOpen(false)}>
        <Pressable style={styles.menuBackdrop} onPress={() => setMenuOpen(false)}>
          <Pressable
            style={[
              styles.menuPanel,
              { backgroundColor: colors.surface, alignSelf: isRTL ? 'flex-end' : 'flex-start' },
            ]}>
            <View style={[styles.menuProfile, { backgroundColor: colors.header }]}>
              <View style={{ alignItems: isRTL ? 'flex-end' : 'flex-start' }}>
                <Avatar name={currentUser.name} color={currentUser.color} size={64} image={currentUser.avatar} />
              </View>
              <Text style={[styles.menuName, { fontSize: fs(17), textAlign: align }]}>{currentUser.name}</Text>
              <Text style={[styles.menuPhone, { textAlign: align }]}>{currentUser.phone}</Text>
            </View>
            <ListRow icon="people" iconColor="#2AABEE" title={t.newGroup}
              onPress={() => go(() => navigation.navigate('NewGroupPicker'))} />
            <ListRow icon="megaphone" iconColor="#F59E0B" title={t.newChannel}
              onPress={() => go(() => navigation.navigate('NewChannel'))} />
            <ListRow icon="person" iconColor="#0ACF83" title={t.contacts}
              onPress={() => go(() => navigation.navigate('Contacts'))} />
            <ListRow icon="settings" iconColor="#707579" title={t.settings}
              onPress={() => go(() => navigation.navigate('Settings'))} />
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

/** Screen 5 — Global search */
export function SearchScreen({ navigation }: ScreenProps<'Search'>) {
  const { colors, fs } = useAppearance();
  const { t, row, align, backIcon, marginStart } = useLanguage();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const chatResults = useMemo(
    () => (q ? chats.filter((c) => c.title.toLowerCase().includes(q)) : []),
    [q],
  );

  const messageResults = useMemo(() => {
    if (!q) return [];
    const results: { id: string; chatTitle: string; text: string; chat: Chat }[] = [];
    for (const chat of chats) {
      const messages =
        chat.type === 'private' && chat.contactId
          ? messagesForContact(chat.contactId)
          : chat.type === 'group'
            ? groupMessages
            : channelPosts.map((post) => ({
                id: post.id,
                text: post.text,
                time: post.time,
                outgoing: false,
              }));
      for (const message of messages) {
        if (message.text.toLowerCase().includes(q)) {
          results.push({ id: `${chat.id}-${message.id}`, chatTitle: chat.title, text: message.text, chat });
        }
      }
    }
    return results;
  }, [q]);

  const hasResults = chatResults.length > 0 || messageResults.length > 0;

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <View style={[styles.appBar, { flexDirection: row, backgroundColor: colors.header, paddingTop: insets.top + 6 }]}>
        <Pressable style={styles.appBarButton} onPress={() => navigation.goBack()} accessibilityLabel={t.back}>
          <Ionicons name={backIcon} size={24} color={colors.headerText} />
        </Pressable>
        <TextInput
          style={[styles.searchInput, { fontSize: fs(17), textAlign: align }]}
          placeholder={t.searchPlaceholder}
          placeholderTextColor="rgba(255,255,255,0.75)"
          value={query}
          onChangeText={setQuery}
          autoFocus
          returnKeyType="search"
        />
        {query ? (
          <Pressable style={styles.appBarButton} onPress={() => setQuery('')} accessibilityLabel={t.clearSearch}>
            <Ionicons name="close" size={24} color={colors.headerText} />
          </Pressable>
        ) : null}
      </View>

      {!q ? (
        <EmptyState title={t.search} hint={t.searchHint} />
      ) : !hasResults ? (
        <EmptyState title={t.noResults} hint={t.noResultsHint} />
      ) : (
        <FlatList
          data={[{ key: 'content' }]}
          keyExtractor={(item) => item.key}
          renderItem={() => (
            <View>
              {chatResults.length > 0 ? (
                <>
                  <SectionHeader title={t.chatsSection} />
                  {chatResults.map((chat) => (
                    <ChatRow key={chat.id} chat={chat} onPress={() => openChat(navigation, chat)} />
                  ))}
                </>
              ) : null}
              {messageResults.length > 0 ? (
                <>
                  <SectionHeader title={t.messagesSection} />
                  {messageResults.map((result) => (
                    <Pressable
                      key={result.id}
                      style={[styles.messageResult, { flexDirection: row }]}
                      onPress={() => openChat(navigation, result.chat)}>
                      <Avatar name={result.chatTitle} color={result.chat.color} size={46} image={result.chat.avatar} />
                      <View style={[styles.messageResultTexts, marginStart(12)]}>
                        <Text style={[styles.resultTitle, { color: colors.text, fontSize: fs(15), textAlign: align }]}>
                          {result.chatTitle}
                        </Text>
                        <Text numberOfLines={2} style={{ color: colors.secondaryText, fontSize: fs(14), textAlign: align }}>
                          {result.text}
                        </Text>
                      </View>
                    </Pressable>
                  ))}
                </>
              ) : null}
            </View>
          )}
        />
      )}
    </View>
  );
}

/** Screen 6 — Contacts */
export function ContactsScreen({ navigation }: ScreenProps<'Contacts'>) {
  const { colors, fs } = useAppearance();
  const { t, row, align, marginStart } = useLanguage();
  const sorted = useMemo(() => [...contacts].sort((a, b) => a.name.localeCompare(b.name)), []);

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <Text style={[styles.listHint, { color: colors.secondaryText, fontSize: fs(14), textAlign: align }]}>
            {sorted.length} {t.contactsCount}
          </Text>
        }
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [
              styles.contactRow,
              { flexDirection: row },
              pressed && { backgroundColor: colors.divider },
            ]}
            onPress={() => navigation.navigate('PrivateChat', { contactId: item.id })}>
            <Avatar name={item.name} color={item.color} size={50} online={item.online} image={item.avatar} />
            <View style={[styles.contactTexts, marginStart(14)]}>
              <Text style={[styles.resultTitle, { color: colors.text, fontSize: fs(16), textAlign: align }]}>{item.name}</Text>
              <Text style={{ color: item.online ? colors.accent : colors.secondaryText, fontSize: fs(13), textAlign: align }}>
                {statusLabel(item.status, t)}
              </Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

/** Screen 7 — New message */
export function NewMessageScreen({ navigation }: ScreenProps<'NewMessage'>) {
  const { colors, fs } = useAppearance();
  const { t, row, align, marginStart } = useLanguage();
  const sorted = useMemo(() => [...contacts].sort((a, b) => a.name.localeCompare(b.name)), []);

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View>
            <ListRow icon="people" iconColor="#2AABEE" title={t.newGroup}
              onPress={() => navigation.navigate('NewGroupPicker')} />
            <ListRow icon="megaphone" iconColor="#F59E0B" title={t.newChannel}
              onPress={() => navigation.navigate('NewChannel')} />
            <SectionHeader title={t.contacts} />
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [
              styles.contactRow,
              { flexDirection: row },
              pressed && { backgroundColor: colors.divider },
            ]}
            onPress={() => navigation.navigate('PrivateChat', { contactId: item.id })}>
            <Avatar name={item.name} color={item.color} size={50} online={item.online} image={item.avatar} />
            <View style={[styles.contactTexts, marginStart(14)]}>
              <Text style={[styles.resultTitle, { color: colors.text, fontSize: fs(16), textAlign: align }]}>{item.name}</Text>
              <Text style={{ color: item.online ? colors.accent : colors.secondaryText, fontSize: fs(13), textAlign: align }}>
                {statusLabel(item.status, t)}
              </Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  appBar: { alignItems: 'center', paddingHorizontal: 4, paddingBottom: 10 },
  appBarButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  appBarTitle: { flex: 1, fontWeight: '700' },
  searchInput: { flex: 1, color: '#FFFFFF', paddingVertical: 8 },
  fab: {
    position: 'absolute',
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000000',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  menuBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', flexDirection: 'row' },
  menuPanel: { width: '82%', maxWidth: 330, height: '100%' },
  menuProfile: { paddingHorizontal: 18, paddingTop: 54, paddingBottom: 18 },
  menuName: { color: '#FFFFFF', fontWeight: '700', marginTop: 14 },
  menuPhone: { color: 'rgba(255,255,255,0.85)', marginTop: 3 },
  listHint: { paddingHorizontal: 16, paddingVertical: 10 },
  contactRow: { alignItems: 'center', paddingHorizontal: 14, paddingVertical: 8 },
  contactTexts: { flex: 1 },
  resultTitle: { fontWeight: '600' },
  messageResult: { alignItems: 'center', paddingHorizontal: 14, paddingVertical: 9 },
  messageResultTexts: { flex: 1 },
});
