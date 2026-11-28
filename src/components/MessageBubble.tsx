import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useChats } from "../context/ChatContext";
import { Message } from "../types/chat";

interface MessageBubbleProps {
  message: Message;
  isSameSenderAsPrev: boolean;
  onLongPress: () => void;
}

export default function MessageBubble({
  message,
  isSameSenderAsPrev,
  onLongPress,
}: MessageBubbleProps) {
  const { colors, settings } = useChats();
  const isMe = message.sender === "me";

  return (
    <View
      style={[
        styles.row,
        isMe ? styles.rowRight : styles.rowLeft,
        { marginTop: isSameSenderAsPrev ? 3 : 10 },
      ]}
    >
      <Pressable
        onLongPress={onLongPress}
        delayLongPress={300}
        style={({ pressed }) => [
          styles.bubble,
          isMe
            ? {
                backgroundColor: colors.sentBubble,
                borderBottomRightRadius: 4,
              }
            : {
                backgroundColor: colors.receivedBubble,
                borderBottomLeftRadius: 4,
              },
          pressed && styles.pressed,
        ]}
      >
        <Text
          style={[
            styles.text,
            { color: isMe ? colors.sentText : colors.receivedText },
          ]}
        >
          {message.text}
        </Text>

        <View style={styles.meta}>
          <Text
            style={[
              styles.time,
              {
                color: isMe ? "rgba(255, 255, 255, 0.78)" : colors.textMuted,
              },
            ]}
          >
            {message.time}
          </Text>
          {isMe && settings.readReceipts && (
            <Ionicons
              name="checkmark-done"
              size={14}
              color="rgba(255, 255, 255, 0.9)"
              style={styles.checkIcon}
            />
          )}
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    paddingHorizontal: 14,
  },
  rowRight: {
    justifyContent: "flex-end",
  },
  rowLeft: {
    justifyContent: "flex-start",
  },
  bubble: {
    maxWidth: "78%",
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingTop: 9,
    paddingBottom: 7,
  },
  pressed: {
    opacity: 0.82,
  },
  text: {
    fontSize: 15,
    lineHeight: 20,
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    marginTop: 4,
  },
  time: {
    fontSize: 11,
  },
  checkIcon: {
    marginLeft: 4,
  },
});
