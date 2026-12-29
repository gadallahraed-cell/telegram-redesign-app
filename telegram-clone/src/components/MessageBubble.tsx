import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppearance } from '../theme/AppearanceContext';
import { useLanguage } from '../i18n';

export interface MessageBubbleProps {
  text: string;
  time: string;
  outgoing: boolean;
  read?: boolean;
  senderName?: string;
  senderColor?: string;
}

/**
 * Reusable chat message bubble.
 * Outgoing messages sit on the end side (right in English, left in
 * Arabic) with read ticks; incoming messages sit on the start side.
 * In group chats the sender name is shown in the sender's own color.
 */
export function MessageBubble({ text, time, outgoing, read, senderName, senderColor }: MessageBubbleProps) {
  const { colors, fs } = useAppearance();
  const { isRTL, align } = useLanguage();
  // In RTL the whole row flips: outgoing goes to the left.
  const alignEnd = outgoing !== isRTL;

  return (
    <View style={[styles.row, alignEnd ? styles.rowEnd : styles.rowStart]}>
      <View
        style={[
          styles.bubble,
          // In RTL the time sits at the bottom-left, under the text start,
          // so reserve a little extra room below the text for it.
          isRTL ? { paddingBottom: 16 } : null,
          outgoing
            ? [
                alignEnd ? styles.bubbleOutgoing : styles.bubbleOutgoingRTL,
                { backgroundColor: colors.outgoingBubble },
              ]
            : [
                alignEnd ? styles.bubbleIncomingRTL : styles.bubbleIncoming,
                { backgroundColor: colors.incomingBubble },
              ],
        ]}>
        {!outgoing && senderName ? (
          <Text
            style={[
              styles.sender,
              { color: senderColor ?? colors.accent, fontSize: fs(13), textAlign: align },
            ]}>
            {senderName}
          </Text>
        ) : null}
        <Text style={[styles.text, { color: colors.text, fontSize: fs(16), lineHeight: fs(21) }]}>
          {text}
          {/* Reserve space so the time never overlaps the last line of text. */}
          {'                '}
        </Text>
        <View style={[styles.meta, isRTL ? { left: 8, flexDirection: 'row-reverse' } : { right: 8 }]}>
          <Text style={[styles.time, { color: colors.secondaryText, fontSize: fs(11) }]}>{time}</Text>
          {outgoing ? (
            <Ionicons
              name={read ? 'checkmark-done' : 'checkmark'}
              size={15}
              color={read ? '#4FAE4E' : colors.secondaryText}
              style={isRTL ? styles.tickRTL : styles.tick}
            />
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', marginVertical: 2, paddingHorizontal: 10 },
  rowEnd: { justifyContent: 'flex-end' },
  rowStart: { justifyContent: 'flex-start' },
  bubble: {
    maxWidth: '82%',
    paddingHorizontal: 10,
    paddingTop: 6,
    paddingBottom: 8,
    borderRadius: 14,
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  bubbleOutgoing: { borderBottomRightRadius: 4 },
  bubbleOutgoingRTL: { borderBottomLeftRadius: 4 },
  bubbleIncoming: { borderBottomLeftRadius: 4 },
  bubbleIncomingRTL: { borderBottomRightRadius: 4 },
  sender: { fontWeight: '700', marginBottom: 2 },
  text: {},
 meta: {
  alignSelf: 'flex-end',
  marginTop: 4,
  flexDirection: 'row',
  alignItems: 'center',
},
  time: {},
  tick: { marginLeft: 2 },
  tickRTL: { marginRight: 2 },
});
