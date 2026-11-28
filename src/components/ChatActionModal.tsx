import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useChats } from "../context/ChatContext";
import { Chat } from "../types/chat";

interface ChatActionModalProps {
  chat: Chat | null;
  onClose: () => void;
  onTogglePin: (chatId: number) => void;
  onToggleUnread: (chatId: number) => void;
  onDelete: (chatId: number) => void;
}

export default function ChatActionModal({
  chat,
  onClose,
  onTogglePin,
  onToggleUnread,
  onDelete,
}: ChatActionModalProps) {
  const { colors } = useChats();

  if (!chat) return null;

  return (
    <Modal
      visible={Boolean(chat)}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable
        style={[styles.overlay, { backgroundColor: colors.overlay }]}
        onPress={onClose}
      >
        <Pressable
          style={[
            styles.sheet,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={[styles.header, { borderBottomColor: colors.border }]}>
            <Text style={[styles.title, { color: colors.text }]}>
              {chat.name}
            </Text>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.option,
              pressed && { backgroundColor: colors.surfaceSecondary },
            ]}
            onPress={() => {
              onTogglePin(chat.id);
              onClose();
            }}
          >
            <Ionicons
              name={chat.pinned ? "pin-outline" : "pin"}
              size={20}
              color={colors.text}
            />
            <Text style={[styles.optionText, { color: colors.text }]}>
              {chat.pinned ? "Unpin Chat" : "Pin Chat"}
            </Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.option,
              pressed && { backgroundColor: colors.surfaceSecondary },
            ]}
            onPress={() => {
              onToggleUnread(chat.id);
              onClose();
            }}
          >
            <Ionicons
              name={
                chat.unreadCount > 0 ? "mail-open-outline" : "mail-unread-outline"
              }
              size={20}
              color={colors.text}
            />
            <Text style={[styles.optionText, { color: colors.text }]}>
              {chat.unreadCount > 0 ? "Mark as Read" : "Mark as Unread"}
            </Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.option,
              pressed && { backgroundColor: colors.surfaceSecondary },
            ]}
            onPress={() => {
              onDelete(chat.id);
              onClose();
            }}
          >
            <Ionicons name="trash-outline" size={20} color={colors.danger} />
            <Text style={[styles.optionText, { color: colors.danger }]}>
              Delete Chat
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.cancelBtn,
              { backgroundColor: colors.surfaceSecondary },
            ]}
            onPress={onClose}
          >
            <Text style={[styles.cancelText, { color: colors.text }]}>
              Cancel
            </Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 16,
  },
  sheet: {
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: "hidden",
    paddingBottom: 12,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    gap: 14,
  },
  optionText: {
    fontSize: 16,
    fontWeight: "500",
  },
  cancelBtn: {
    marginHorizontal: 16,
    marginTop: 6,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: "center",
  },
  cancelText: {
    fontSize: 15,
    fontWeight: "600",
  },
});
