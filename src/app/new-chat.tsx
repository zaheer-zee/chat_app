import React, { useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Avatar from "../components/Avatar";
import { useChats } from "../context/ChatContext";
import { getInitials } from "../utils/chatHelpers";

export default function NewChatScreen() {
  const { chats, colors, createChat, markAsRead } = useChats();
  const [name, setName] = useState("");

  const filteredContacts = useMemo(() => {
    const q = name.trim().toLowerCase();
    if (!q) return chats;
    return chats.filter((c) => c.name.toLowerCase().includes(q));
  }, [chats, name]);

  const handleStartNewChat = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const chatId = createChat(trimmed);
    markAsRead(chatId);
    router.replace(`/chat/${chatId}`);
  };

  const handleSelectExisting = (chatId: number) => {
    markAsRead(chatId);
    router.replace(`/chat/${chatId}`);
  };

  return (
    <SafeAreaView
      edges={["top", "bottom"]}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      {/* Modal Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()} hitSlop={10}>
          <Text style={[styles.cancelText, { color: colors.primary }]}>
            Cancel
          </Text>
        </Pressable>
        <Text style={[styles.title, { color: colors.text }]}>New Chat</Text>
        <View style={styles.spacer} />
      </View>

      {/* Name Input */}
      <View style={styles.inputSection}>
        <View
          style={[
            styles.inputRow,
            {
              backgroundColor: colors.surfaceSecondary,
              borderColor: colors.border,
            },
          ]}
        >
          <Text style={[styles.toLabel, { color: colors.textMuted }]}>To:</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Enter contact name..."
            placeholderTextColor={colors.textMuted}
            style={[styles.input, { color: colors.text }]}
            autoFocus
            returnKeyType="go"
            onSubmitEditing={handleStartNewChat}
          />
        </View>

        {name.trim().length > 0 && (
          <Pressable
            onPress={handleStartNewChat}
            style={({ pressed }) => [
              styles.createRow,
              {
                backgroundColor: colors.primaryLight,
                borderColor: colors.primary,
              },
              pressed && { opacity: 0.85 },
            ]}
          >
            <Avatar
              name={name.trim()}
              initials={getInitials(name.trim())}
              size={40}
              isOnline
            />
            <View style={styles.createInfo}>
              <Text style={[styles.createTitle, { color: colors.primary }]}>
                Start chat with &ldquo;{name.trim()}&rdquo;
              </Text>
              <Text style={[styles.createSub, { color: colors.textSecondary }]}>
                Tap to open conversation
              </Text>
            </View>
            <Ionicons
              name="arrow-forward-circle"
              size={24}
              color={colors.primary}
            />
          </Pressable>
        )}
      </View>

      <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>
        CONTACTS
      </Text>

      <FlatList
        data={filteredContacts}
        keyExtractor={(item) => String(item.id)}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <Pressable
            onPress={() => handleSelectExisting(item.id)}
            style={({ pressed }) => [
              styles.contactRow,
              { borderBottomColor: colors.border },
              pressed && { backgroundColor: colors.surfaceSecondary },
            ]}
          >
            <Avatar
              name={item.name}
              initials={item.avatar}
              size={44}
              isOnline={item.isOnline}
            />
            <View style={styles.contactInfo}>
              <Text style={[styles.contactName, { color: colors.text }]}>
                {item.name}
              </Text>
              <Text
                style={[styles.contactStatus, { color: colors.textSecondary }]}
              >
                {item.isOnline ? "online" : item.lastSeen ?? "offline"}
              </Text>
            </View>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  cancelText: {
    fontSize: 16,
    fontWeight: "500",
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
  },
  spacer: {
    width: 50,
  },
  inputSection: {
    padding: 16,
    gap: 12,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
  },
  toLabel: {
    fontSize: 15,
    fontWeight: "600",
  },
  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 0,
  },
  createRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    gap: 12,
  },
  createInfo: {
    flex: 1,
  },
  createTitle: {
    fontSize: 15,
    fontWeight: "700",
  },
  createSub: {
    fontSize: 12,
    marginTop: 2,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.6,
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  contactInfo: {
    flex: 1,
    marginLeft: 12,
  },
  contactName: {
    fontSize: 16,
    fontWeight: "600",
  },
  contactStatus: {
    fontSize: 12,
    marginTop: 2,
  },
});
