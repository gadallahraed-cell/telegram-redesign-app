import React, { useMemo, useState } from 'react';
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
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppearance } from '../theme/AppearanceContext';
import { Avatar } from '../components/Avatar';
import { ChatHeader, EmptyState, ListRow, SectionHeader } from '../components/ui';
import {
  channelInfo,
  channelPosts,
  contactById,
  contacts,
  type ChannelPost,
} from '../data/mockData';
import { useLanguage, statusLabel } from '../i18n';
import type { ScreenProps } from '../navigation/types';

/** Screen 14 — New group: select members */
export function NewGroupPickerScreen({ navigation }: ScreenProps<'NewGroupPicker'>) {
  const { colors, fs } = useAppearance();
  const { t, row, align, forwardIcon, marginStart, endEdge, isRTL } = useLanguage();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sorted = [...contacts].sort((a, b) => a.name.localeCompare(b.name));
    return q ? sorted.filter((c) => c.name.toLowerCase().includes(q)) : sorted;
  }, [query]);

  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <View style={[styles.searchBar, { flexDirection: row, backgroundColor: colors.divider }]}>
        <Ionicons name="search" size={20} color={colors.secondaryText} />
        <TextInput
          style={[styles.searchInput, marginStart(8), { color: colors.text, fontSize: fs(16), textAlign: align }]}
          placeholder={t.searchPlaceholder}
          placeholderTextColor={colors.secondaryText}
          value={query}
          onChangeText={setQuery}
        />
      </View>
      <Text style={[styles.countText, { color: colors.secondaryText, fontSize: fs(14), textAlign: align }]}>
        {selected.length} {t.selectedOf} {contacts.length} {t.selected}
      </Text>

      {filtered.length === 0 ? (
        <EmptyState title={t.noResults} hint={t.noResultsHint} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 100 }}
          renderItem={({ item }) => {
            const isSelected = selected.includes(item.id);
            return (
              <Pressable
                style={({ pressed }) => [
                  styles.contactRow,
                  { flexDirection: row },
                  pressed && { backgroundColor: colors.divider },
                ]}
                onPress={() => toggle(item.id)}>
                <View>
                  <Avatar name={item.name} color={item.color} size={50} online={item.online} image={item.avatar} />
                  {isSelected ? (
                    <View
                      style={[
                        styles.checkBadge,
                        isRTL ? { left: -2 } : { right: -2 },
                        { backgroundColor: colors.accent, borderColor: colors.background },
                      ]}>
                      <Ionicons name="checkmark" size={13} color="#FFFFFF" />
                    </View>
                  ) : null}
                </View>
                <View style={[styles.contactTexts, marginStart(14)]}>
                  <Text style={[styles.contactName, { color: colors.text, fontSize: fs(16), textAlign: align }]}>{item.name}</Text>
                  <Text style={{ color: item.online ? colors.accent : colors.secondaryText, fontSize: fs(13), textAlign: align }}>
                    {statusLabel(item.status, t)}
                  </Text>
                </View>
                <View
                  style={[
                    styles.checkbox,
                    {
                      borderColor: isSelected ? colors.accent : colors.secondaryText,
                      backgroundColor: isSelected ? colors.accent : 'transparent',
                    },
                  ]}>
                  {isSelected ? <Ionicons name="checkmark" size={16} color="#FFFFFF" /> : null}
                </View>
              </Pressable>
            );
          }}
        />
      )}

      <Pressable
        disabled={selected.length === 0}
        style={[
          styles.fab,
          endEdge(18),
          {
            backgroundColor: colors.accent,
            bottom: Math.max(insets.bottom, 16) + 8,
            opacity: selected.length === 0 ? 0.4 : 1,
          },
        ]}
        onPress={() => navigation.navigate('NewGroupDetails', { memberIds: selected })}
        accessibilityLabel={t.next}>
        <Ionicons name={forwardIcon} size={26} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

/** Screen 15 — New group: details */
export function NewGroupDetailsScreen({ navigation, route }: ScreenProps<'NewGroupDetails'>) {
  const { colors, fs } = useAppearance();
  const { t, row, align, marginStart } = useLanguage();
  const [name, setName] = useState('');
  const members = route.params.memberIds.map(contactById);
  const canCreate = name.trim().length > 0;

  return (
    <KeyboardAvoidingView
      style={[styles.screen, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.formContent}>
        <View style={[styles.createHeader, { flexDirection: row }]}>
          <Pressable
            style={[styles.cameraCircle, { backgroundColor: colors.accent }]}
            accessibilityLabel={t.groupPhoto}>
            <Ionicons name="camera" size={34} color="#FFFFFF" />
          </Pressable>
          <TextInput
            style={[
              styles.nameInput,
              marginStart(18),
              { color: colors.text, borderBottomColor: colors.accent, fontSize: fs(18), textAlign: align },
            ]}
            placeholder={t.groupName}
            placeholderTextColor={colors.secondaryText}
            value={name}
            onChangeText={setName}
            autoFocus
          />
        </View>

        <SectionHeader title={`${members.length} ${t.members}`} />
        {members.map((member) => (
          <View key={member.id} style={[styles.contactRow, { flexDirection: row }]}>
            <Avatar name={member.name} color={member.color} size={46} online={member.online} image={member.avatar} />
            <View style={[styles.contactTexts, marginStart(14)]}>
              <Text style={[styles.contactName, { color: colors.text, fontSize: fs(15), textAlign: align }]}>{member.name}</Text>
              <Text style={{ color: colors.secondaryText, fontSize: fs(13), textAlign: align }}>{statusLabel(member.status, t)}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <Pressable
        disabled={!canCreate}
        style={[styles.primaryButton, { backgroundColor: colors.accent, opacity: canCreate ? 1 : 0.45 }]}
        onPress={() =>
          navigation.navigate('GroupChat', {
            groupName: name.trim(),
            memberIds: route.params.memberIds,
          })
        }>
        <Text style={[styles.primaryButtonText, { fontSize: fs(16) }]}>{t.create}</Text>
      </Pressable>
    </KeyboardAvoidingView>
  );
}

function PostCard({ post }: { post: ChannelPost }) {
  const { colors, fs } = useAppearance();
  const { t, row, isRTL } = useLanguage();
  const [reacted, setReacted] = useState<string | null>(null);

  return (
    <View
      style={[
        styles.postCard,
        { backgroundColor: colors.incomingBubble, alignSelf: isRTL ? 'flex-end' : 'flex-start' },
      ]}>
      {post.image ? <Image source={post.image} style={styles.postImage} resizeMode="cover" /> : null}
      <Text style={[styles.postText, { color: colors.text, fontSize: fs(15), lineHeight: fs(21) }]}>
        {post.text}
      </Text>
      <View style={[styles.reactionRow, { flexDirection: row }]}>
        {post.reactions.map((reaction) => {
          const active = reacted === reaction.emoji;
          return (
            <Pressable
              key={reaction.emoji}
              style={[
                styles.reactionPill,
                { backgroundColor: active ? colors.accent : colors.divider },
              ]}
              onPress={() => setReacted(active ? null : reaction.emoji)}>
              <Text style={{ fontSize: fs(13), color: active ? '#FFFFFF' : colors.text }}>
                {reaction.emoji} {reaction.count + (active ? 1 : 0)}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <View style={[styles.postMeta, { flexDirection: row }]}>
        <Ionicons name="eye-outline" size={15} color={colors.secondaryText} />
        <Text style={[styles.postMetaText, { color: colors.secondaryText, fontSize: fs(12) }]}>
          {post.views}
        </Text>
        <Text style={[styles.postMetaText, { color: colors.secondaryText, fontSize: fs(12) }]}>{post.time}</Text>
      </View>
    </View>
  );
}

/** Screen 16 — Channel feed */
export function ChannelFeedScreen({ navigation, route }: ScreenProps<'ChannelFeed'>) {
  const { colors } = useAppearance();
  const { t } = useLanguage();
  const channelName = route.params?.channelName ?? channelInfo.name;
  const description = route.params?.description;
  const isNewChannel = Boolean(route.params?.isNew);
  const posts = isNewChannel
    ? [
        {
          id: 'welcome-post',
          text: description
            ? `${t.welcomeToChannel} ${channelName}! ${description}`
            : `${t.welcomeToChannel} ${channelName}! ${t.firstPost}`,
          time: t.now,
          views: '1',
          reactions: [{ emoji: '\u2764\uFE0F', count: 0 }],
        },
      ]
    : channelPosts;

  return (
    <View style={[styles.screen, { backgroundColor: colors.chatBackground }]}>
      <ChatHeader
        title={channelName}
        subtitle={isNewChannel ? `1 ${t.subscriber}` : `${channelInfo.subscribers} ${t.subscribers}`}
        color={channelInfo.color}
        image={isNewChannel ? undefined : channelInfo.avatar}
        verified={!isNewChannel}
        onBack={() => navigation.goBack()}
        onPressTitle={() => navigation.navigate('ChannelInfo', { channelName, description, isNew: isNewChannel })}
      />
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.feedContent}
        renderItem={({ item }) => <PostCard post={item} />}
      />
      <View style={[styles.muteBar, { backgroundColor: colors.surface, borderTopColor: colors.divider }]}>
        <Text style={[styles.muteText, { color: colors.accent }]}>{t.mute}</Text>
      </View>
    </View>
  );
}

/** Screen 17 — Channel info */
export function ChannelInfoScreen({ navigation, route }: ScreenProps<'ChannelInfo'>) {
  const { colors, fs } = useAppearance();
  const { t } = useLanguage();
  const channelName = route.params?.channelName ?? channelInfo.name;
  const description = route.params?.description ?? channelInfo.description;
  const isNewChannel = Boolean(route.params?.isNew);
  const publicLink = isNewChannel
    ? `t.me/${channelName.toLowerCase().replace(/[^a-z0-9]+/g, '')}`
    : channelInfo.link;
  const [notificationsOn, setNotificationsOn] = useState(true);

  return (
    <ScrollView style={[styles.screen, { backgroundColor: colors.background }]}>
      <View style={styles.profileHeader}>
        <Avatar name={channelName} color={channelInfo.color} size={110} image={isNewChannel ? undefined : channelInfo.avatar} />
        <Text style={[styles.profileName, { color: colors.text, fontSize: fs(22) }]}>{channelName}</Text>
        <Text style={{ color: colors.secondaryText, fontSize: fs(14) }}>
          {isNewChannel ? `1 ${t.subscriber}` : `${channelInfo.subscribers} ${t.subscribers}`}
        </Text>
      </View>

      <SectionHeader title={t.info} />
      <ListRow icon="information-circle" iconColor="#2AABEE" title={description} subtitle={t.description} />
      <ListRow icon="link" iconColor="#0ACF83" title={publicLink} subtitle={t.publicLink} />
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
        onPress={() => navigation.navigate('SharedMedia', { title: channelName })}
      />

      <SectionHeader title={t.actions} />
      <ListRow
        icon="megaphone"
        iconColor="#8774E1"
        title={t.openChannel}
        onPress={() => navigation.navigate('ChannelFeed', { channelName, description, isNew: isNewChannel })}
      />
    </ScrollView>
  );
}

/** Screen 18 — New channel */
export function NewChannelScreen({ navigation }: ScreenProps<'NewChannel'>) {
  const { colors, fs } = useAppearance();
  const { t, row, align, marginStart } = useLanguage();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const canCreate = name.trim().length > 0;

  return (
    <KeyboardAvoidingView
      style={[styles.screen, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.formContent}>
        <View style={[styles.createHeader, { flexDirection: row }]}>
          <Pressable
            style={[styles.cameraCircle, { backgroundColor: colors.accent }]}
            accessibilityLabel={t.channelPhoto}>
            <Ionicons name="camera" size={34} color="#FFFFFF" />
          </Pressable>
          <TextInput
            style={[
              styles.nameInput,
              marginStart(18),
              { color: colors.text, borderBottomColor: colors.accent, fontSize: fs(18), textAlign: align },
            ]}
            placeholder={t.channelName}
            placeholderTextColor={colors.secondaryText}
            value={name}
            onChangeText={setName}
            autoFocus
          />
        </View>
        <TextInput
          style={[
            styles.descriptionInput,
            { color: colors.text, borderBottomColor: colors.divider, fontSize: fs(16), textAlign: align },
          ]}
          placeholder={t.description}
          placeholderTextColor={colors.secondaryText}
          value={description}
          onChangeText={setDescription}
          multiline
        />
        <Text style={[styles.formHint, { color: colors.secondaryText, fontSize: fs(13), textAlign: align }]}>
          {t.channelDescriptionHint}
        </Text>
      </ScrollView>

      <Pressable
        disabled={!canCreate}
        style={[styles.primaryButton, { backgroundColor: colors.accent, opacity: canCreate ? 1 : 0.45 }]}
        onPress={() =>
          navigation.navigate('ChannelFeed', {
            channelName: name.trim(),
            description: description.trim() || undefined,
            isNew: true,
          })
        }>
        <Text style={[styles.primaryButtonText, { fontSize: fs(16) }]}>{t.create}</Text>
      </Pressable>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  searchBar: {
    alignItems: 'center',
    marginHorizontal: 14,
    marginTop: 12,
    borderRadius: 22,
    paddingHorizontal: 14,
    height: 44,
  },
  searchInput: { flex: 1, paddingVertical: 0 },
  countText: { paddingHorizontal: 18, paddingVertical: 10 },
  contactRow: { alignItems: 'center', paddingHorizontal: 14, paddingVertical: 8 },
  contactTexts: { flex: 1 },
  contactName: { fontWeight: '600' },
  checkBadge: {
    position: 'absolute',
    bottom: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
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
  formContent: { paddingBottom: 24 },
  createHeader: { alignItems: 'center', paddingHorizontal: 20, paddingTop: 24 },
  cameraCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameInput: { flex: 1, borderBottomWidth: 1.5, paddingVertical: 10 },
  descriptionInput: {
    marginHorizontal: 20,
    marginTop: 28,
    borderBottomWidth: 1,
    paddingVertical: 10,
    minHeight: 48,
  },
  formHint: { marginHorizontal: 20, marginTop: 10 },
  primaryButton: {
    marginHorizontal: 20,
    marginBottom: 24,
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: { color: '#FFFFFF', fontWeight: '700', textTransform: 'uppercase' },
  feedContent: { padding: 12, paddingBottom: 20 },
  postCard: {
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    maxWidth: 520,
    width: '92%',
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  postImage: { width: '100%', height: 220, borderRadius: 10, marginBottom: 10 },
  postText: {},
  reactionRow: { flexWrap: 'wrap', gap: 8, marginTop: 12 },
  reactionPill: { borderRadius: 14, paddingHorizontal: 10, paddingVertical: 5 },
  postMeta: { alignItems: 'center', justifyContent: 'flex-end', marginTop: 10, gap: 4 },
  postMetaText: {},
  muteBar: {
    alignItems: 'center',
    paddingVertical: 14,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  muteText: { fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  profileHeader: { alignItems: 'center', paddingTop: 28, paddingBottom: 10, paddingHorizontal: 24 },
  profileName: { fontWeight: '700', marginTop: 16, textAlign: 'center' },
});
