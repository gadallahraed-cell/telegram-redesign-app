// All data in this file is fictional and stored locally in the app.
// There is no backend and no connection to Telegram servers.
import type { ImageSourcePropType } from 'react-native';

export interface Contact {
  id: string;
  name: string;
  username: string;
  phone: string;
  status: string;
  color: string;
  online?: boolean;
  /** Local dummy profile image (illustrated, generated for this project). */
  avatar?: ImageSourcePropType;
}

export interface Message {
  id: string;
  text: string;
  time: string;
  outgoing: boolean;
  read?: boolean;
  senderName?: string;
  senderColor?: string;
}

export type ChatType = 'private' | 'group' | 'channel';

export interface Chat {
  id: string;
  type: ChatType;
  title: string;
  preview: string;
  time: string;
  color: string;
  unread?: number;
  pinned?: boolean;
  muted?: boolean;
  verified?: boolean;
  contactId?: string;
  online?: boolean;
  avatar?: ImageSourcePropType;
}

export interface Country {
  name: string;
  nameAr: string;
  dialCode: string;
  flag: string;
}

export const countries: Country[] = [
  { name: 'Palestine', nameAr: 'فلسطين', dialCode: '+970', flag: '\u{1F1F5}\u{1F1F8}' },
  { name: 'Egypt', nameAr: 'مصر', dialCode: '+20', flag: '\u{1F1EA}\u{1F1EC}' },
  { name: 'Saudi Arabia', nameAr: 'السعودية', dialCode: '+966', flag: '\u{1F1F8}\u{1F1E6}' },
  { name: 'Oman', nameAr: 'عُمان', dialCode: '+968', flag: '\u{1F1F4}\u{1F1F2}' },
  { name: 'United Arab Emirates', nameAr: 'الإمارات', dialCode: '+971', flag: '\u{1F1E6}\u{1F1EA}' },
  { name: 'Kuwait', nameAr: 'الكويت', dialCode: '+965', flag: '\u{1F1F0}\u{1F1FC}' },
  { name: 'United States', nameAr: 'الولايات المتحدة', dialCode: '+1', flag: '\u{1F1FA}\u{1F1F8}' },
  { name: 'United Kingdom', nameAr: 'المملكة المتحدة', dialCode: '+44', flag: '\u{1F1EC}\u{1F1E7}' },
  { name: 'Germany', nameAr: 'ألمانيا', dialCode: '+49', flag: '\u{1F1E9}\u{1F1EA}' },
];

export const currentUser = {
  name: 'Raed Jadallah',
  username: '@raedjadallah',
  phone: '+970 59 123 4567',
  color: '#2AABEE',
  avatar: require('../../assets/avatars/avatar-raed.jpg') as ImageSourcePropType,
};

/** Phone/code image for the Mobile Dev Course group. */
export const groupAvatar: ImageSourcePropType = require('../../assets/avatars/group-mobile-dev.png');

export const contacts: Contact[] = [
  { id: 'c1', name: 'Ahmed Samy', username: '@ahmedsamy', phone: '+20 101 555 0101', status: 'online', color: '#E17076', online: true, avatar: require('../../assets/avatars/avatar-ahmed.png') },
  { id: 'c2', name: 'Layla Hassan', username: '@laylahassan', phone: '+20 102 555 0102', status: 'last seen recently', color: '#FAA774', avatar: require('../../assets/avatars/avatar-layla.png') },
  { id: 'c3', name: 'Omar Adel', username: '@omaradel', phone: '+20 103 555 0103', status: 'online', color: '#A695E7', online: true, avatar: require('../../assets/avatars/avatar-omar.png') },
  { id: 'c4', name: 'Sara Nabil', username: '@saranabil', phone: '+20 104 555 0104', status: 'last seen 2 hours ago', color: '#7BC862', avatar: require('../../assets/avatars/avatar-sara.png') },
  { id: 'c5', name: 'Youssef Karim', username: '@youssefkarim', phone: '+20 105 555 0105', status: 'last seen recently', color: '#65AADD', avatar: require('../../assets/avatars/avatar-youssef.png') },
  { id: 'c6', name: 'Mariam Tarek', username: '@mariamtarek', phone: '+20 106 555 0106', status: 'online', color: '#EE7AAE', online: true, avatar: require('../../assets/avatars/avatar-mariam.png') },
  { id: 'c7', name: 'Karim Fathy', username: '@karimfathy', phone: '+20 107 555 0107', status: 'last seen yesterday', color: '#6EC9CB', avatar: require('../../assets/avatars/avatar-karim.png') },
  { id: 'c8', name: 'Nour El Din', username: '@noureldin', phone: '+20 108 555 0108', status: 'last seen recently', color: '#F2C94C', avatar: require('../../assets/avatars/avatar-nour.png') },
];

export const contactById = (id: string): Contact =>
  contacts.find((c) => c.id === id) ?? contacts[0];

export const chats: Chat[] = [
  {
    id: 'chat-group',
    type: 'group',
    title: 'Mobile Dev Course',
    preview: 'Layla: The new assignment is posted',
    time: '11:42 AM',
    color: '#8774E1',
    avatar: require('../../assets/avatars/group-mobile-dev.png'),
    unread: 3,
    pinned: true,
  },
  {
    id: 'chat-c1',
    type: 'private',
    title: 'Ahmed Samy',
    preview: 'See you at the lab tomorrow',
    time: '11:20 AM',
    color: '#E17076',
    avatar: require('../../assets/avatars/avatar-ahmed.png'),
    unread: 2,
    contactId: 'c1',
    online: true,
  },
  {
    id: 'chat-channel',
    type: 'channel',
    title: 'Tech Daily',
    preview: 'React Native tips for beginners',
    time: '10:05 AM',
    color: '#2AABEE',
    avatar: require('../../assets/avatars/channel-tech-daily.png'),
    unread: 12,
    verified: true,
  },
  {
    id: 'chat-c6',
    type: 'private',
    title: 'Mariam Tarek',
    preview: 'I sent you the photos',
    time: '9:48 AM',
    color: '#EE7AAE',
    avatar: require('../../assets/avatars/avatar-mariam.png'),
    contactId: 'c6',
    online: true,
  },
  {
    id: 'chat-c3',
    type: 'private',
    title: 'Omar Adel',
    preview: 'You: Sounds good, let\u2019s do it',
    time: 'Yesterday',
    color: '#A695E7',
    avatar: require('../../assets/avatars/avatar-omar.png'),
    contactId: 'c3',
    online: true,
  },
  {
    id: 'chat-c4',
    type: 'private',
    title: 'Sara Nabil',
    preview: 'Thanks for your help!',
    time: 'Yesterday',
    color: '#7BC862',
    avatar: require('../../assets/avatars/avatar-sara.png'),
    contactId: 'c4',
  },
  {
    id: 'chat-announcements',
    type: 'channel',
    title: 'University Announcements',
    preview: 'Exam schedule is now available',
    time: 'Mon',
    color: '#0ACF83',
    avatar: require('../../assets/avatars/channel-university.png'),
    unread: 5,
    muted: true,
    verified: true,
  },
  {
    id: 'chat-c5',
    type: 'private',
    title: 'Youssef Karim',
    preview: 'The match starts at 8',
    time: 'Sun',
    color: '#65AADD',
    avatar: require('../../assets/avatars/avatar-youssef.png'),
    contactId: 'c5',
  },
];

const defaultThread = (name: string): Message[] => [
  { id: 'm1', text: `Hi ${name.split(' ')[0]}, how is the project going?`, time: '10:02 AM', outgoing: false },
  { id: 'm2', text: 'It is going well, almost finished.', time: '10:05 AM', outgoing: true, read: true },
  { id: 'm3', text: 'Great, send me the final version when it is ready.', time: '10:06 AM', outgoing: false },
];

export const privateMessages: Record<string, Message[]> = {
  c1: [
    { id: 'm1', text: 'Hey Ahmed, did you finish the React Native assignment?', time: '11:02 AM', outgoing: true, read: true },
    { id: 'm2', text: 'Almost. I am working on the chat screens now.', time: '11:10 AM', outgoing: false },
    { id: 'm3', text: 'Nice. The navigation part was the hardest for me.', time: '11:14 AM', outgoing: true, read: true },
    { id: 'm4', text: 'See you at the lab tomorrow', time: '11:20 AM', outgoing: false },
  ],
  c6: [
    { id: 'm1', text: 'Hi Mariam, can you send the trip photos?', time: '9:30 AM', outgoing: true, read: true },
    { id: 'm2', text: 'Sure, one minute.', time: '9:41 AM', outgoing: false },
    { id: 'm3', text: 'I sent you the photos', time: '9:48 AM', outgoing: false },
  ],
  c3: [
    { id: 'm1', text: 'Shall we study together this weekend?', time: '6:12 PM', outgoing: false },
    { id: 'm2', text: 'Sounds good, let\u2019s do it', time: '6:20 PM', outgoing: true, read: true },
  ],
};

export function messagesForContact(contactId: string): Message[] {
  return privateMessages[contactId] ?? defaultThread(contactById(contactId).name);
}

export const groupMembers: Contact[] = contacts.slice(0, 6);

export const groupMessages: Message[] = [
  { id: 'g1', text: 'Good morning everyone!', time: '9:00 AM', outgoing: false, senderName: 'Ahmed Samy', senderColor: '#E17076' },
  { id: 'g2', text: 'Morning! Did anyone check the course page?', time: '9:03 AM', outgoing: false, senderName: 'Omar Adel', senderColor: '#A695E7' },
  { id: 'g3', text: 'Yes, the slides for week 6 are uploaded.', time: '9:07 AM', outgoing: true, read: true },
  { id: 'g4', text: 'The new assignment is posted', time: '11:42 AM', outgoing: false, senderName: 'Layla Hassan', senderColor: '#FAA774' },
];

export interface MediaItem {
  id: string;
  image: ImageSourcePropType;
  sender: string;
  date: string;
  caption: string;
}

export const mediaItems: MediaItem[] = [
  { id: 'p1', image: require('../../assets/media/photo1.png'), sender: 'Ahmed Samy', date: 'Dec 18, 2026', caption: 'Mountain trip' },
  { id: 'p2', image: require('../../assets/media/photo2.png'), sender: 'Mariam Tarek', date: 'Dec 17, 2026', caption: 'Sunset by the sea' },
  { id: 'p3', image: require('../../assets/media/photo3.png'), sender: 'Ahmed Samy', date: 'Dec 15, 2026', caption: 'Forest walk' },
  { id: 'p4', image: require('../../assets/media/photo4.png'), sender: 'Omar Adel', date: 'Dec 12, 2026', caption: 'City lights' },
  { id: 'p5', image: require('../../assets/media/photo5.png'), sender: 'Mariam Tarek', date: 'Dec 10, 2026', caption: 'Beach day' },
  { id: 'p6', image: require('../../assets/media/photo6.png'), sender: 'Sara Nabil', date: 'Dec 8, 2026', caption: 'Lake view' },
];

export const sharedFiles = [
  { id: 'f1', name: 'Lecture-06-Slides.pdf', size: '4.2 MB', date: 'Dec 18, 2026' },
  { id: 'f2', name: 'Assignment-Brief.docx', size: '128 KB', date: 'Dec 16, 2026' },
  { id: 'f3', name: 'Project-Plan.xlsx', size: '86 KB', date: 'Dec 14, 2026' },
  { id: 'f4', name: 'Design-Mockups.zip', size: '12.7 MB', date: 'Dec 11, 2026' },
];

export const sharedLinks = [
  { id: 'l1', title: 'React Native Documentation', url: 'reactnative.dev', description: 'Official React Native docs and guides.' },
  { id: 'l2', title: 'Expo Documentation', url: 'docs.expo.dev', description: 'Guides for building apps with Expo.' },
  { id: 'l3', title: 'React Navigation', url: 'reactnavigation.org', description: 'Routing and navigation for React Native apps.' },
];

export interface ChannelPost {
  id: string;
  text: string;
  image?: ImageSourcePropType;
  time: string;
  views: string;
  reactions: { emoji: string; count: number }[];
}

export const channelInfo = {
  name: 'Tech Daily',
  description: 'Daily technology news, programming tips, and useful tools for developers.',
  link: 't.me/techdaily',
  subscribers: '128K',
  color: '#2AABEE',
  avatar: require('../../assets/avatars/channel-tech-daily.png') as ImageSourcePropType,
};

export const channelPosts: ChannelPost[] = [
  {
    id: 'post1',
    text: 'React Native tips for beginners: keep your components small, reuse them everywhere, and let the navigation library handle the back stack for you.',
    time: '10:05 AM',
    views: '45.2K',
    reactions: [
      { emoji: '\u2764\uFE0F', count: 342 },
      { emoji: '\u{1F44D}', count: 218 },
      { emoji: '\u{1F525}', count: 96 },
    ],
  },
  {
    id: 'post2',
    text: 'A calm view to start the week. Where would you like to travel next?',
    image: require('../../assets/media/photo6.png'),
    time: '8:30 AM',
    views: '38.7K',
    reactions: [
      { emoji: '\u2764\uFE0F', count: 512 },
      { emoji: '\u{1F60D}', count: 204 },
    ],
  },
  {
    id: 'post3',
    text: 'Tip of the day: test your app on a real phone early. Layouts that look fine on an emulator can behave differently on a real device.',
    time: 'Yesterday',
    views: '61.9K',
    reactions: [
      { emoji: '\u{1F44D}', count: 430 },
      { emoji: '\u{1F525}', count: 157 },
    ],
  },
];
