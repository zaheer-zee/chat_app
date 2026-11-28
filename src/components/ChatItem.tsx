import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useChats } from "../context/ChatContext";
import { Chat } from "../types/chat";
import Avatar from "./Avatar";

interface ChatItemProps {
  chat: Chat;
  isTyping?: boolean;
  onPress: () => void;
  onLongPress: () => void;
}

export default function ChatItem({
  chat,
  isTyping = false,
  onPress,
  onLongPress,
}: ChatItemProps) {
  const { colors } = useChats();
  const lastMessage = chat.messages[chat.messages.length - 1];

  const previewText = isTyping
    ? "typing..."
    : lastMessage
      ? lastMessage.sender === "me"
        ? `You: ${lastMessage.text}`
        : lastMessage.text
      : "No messages yet — say hello!";

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={320}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: pressed ? colors.surfaceSecondary : colors.background,
          borderBottomColor: colors.border,
        },
      ]}
    >
      <Avatar
        name={chat.name}
        initials={chat.avatar}
        size={52}
        isOnline={chat.isOnline}
      />

      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={styles.nameRow}>
            <Text
              style={[styles.name, { color: colors.text }]}
              numberOfLines={1}
            >
              {chat.name}
            </Text>
            {chat.pinned && (
              <Ionicons
                name="pin"
                size={14}
                color={colors.primary}
                style={styles.pinIcon}
              />
            )}
          </View>
          <Text
            style={[
              styles.time,
              {
                color:
                  chat.unreadCount > 0 ? colors.unreadBadge : colors.textMuted,
                fontWeight: chat.unreadCount > 0 ? "600" : "400",
              },
            ]}
          >
            {lastMessage?.time ?? ""}
          </Text>
        </View>

        <View style={styles.bottomRow}>
          <Text
            style={[
              styles.message,
              {
                color: isTyping
                  ? colors.primary
                  : chat.unreadCount > 0
                    ? colors.text
                    : colors.textSecondary,
                fontWeight: chat.unreadCount > 0 && !isTyping ? "600" : "400",
                fontStyle: isTyping ? "italic" : "normal",
              },
            ]}
            numberOfLines={1}
          >
            {previewText}
          </Text>

          {chat.unreadCount > 0 && (
            <View
              style={[styles.badge, { backgroundColor: colors.unreadBadge }]}
            >
              <Text style={styles.badgeText}>
                {chat.unreadCount > 99 ? "99+" : chat.unreadCount}
              </Text>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 13,
    alignItems: "center",
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  content: {
    flex: 1,
    marginLeft: 13,
    justifyContent: "center",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    flexShrink: 1,
  },
  pinIcon: {
    marginLeft: 5,
  },
  time: {
    fontSize: 12,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  message: {
    fontSize: 14,
    flex: 1,
    marginRight: 8,
  },
  badge: {
    borderRadius: 12,
    minWidth: 22,
    height: 22,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },
});
