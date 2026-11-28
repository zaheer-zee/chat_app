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
import * as Haptics from "expo-haptics";
import ChatActionModal from "../../components/ChatActionModal";
import ChatItem from "../../components/ChatItem";
import { useChats } from "../../context/ChatContext";
import { Chat, ChatFilter } from "../../types/chat";

const FILTERS: { key: ChatFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "unread", label: "Unread" },
  { key: "pinned", label: "Pinned" },
];

export default function ChatsScreen() {
  const {
    chats,
    colors,
    typingChatIds,
    totalUnread,
    markAsRead,
    togglePin,
    toggleUnread,
    deleteChat,
  } = useChats();

  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<ChatFilter>("all");
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);

  const filteredChats = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return chats.filter((chat) => {
      if (filter === "unread" && chat.unreadCount === 0) return false;
      if (filter === "pinned" && !chat.pinned) return false;

      if (!q) return true;
      const nameMatch = chat.name.toLowerCase().includes(q);
      const lastMsg = chat.messages[chat.messages.length - 1];
      const msgMatch = lastMsg
        ? lastMsg.text.toLowerCase().includes(q)
        : false;
      return nameMatch || msgMatch;
    });
  }, [chats, filter, searchQuery]);

  const handleOpenChat = (chat: Chat) => {
    markAsRead(chat.id);
    router.push(`/chat/${chat.id}`);
  };

  const handleLongPress = (chat: Chat) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    setSelectedChat(chat);
  };

  return (
    <SafeAreaView
      edges={["top"]}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text style={[styles.heading, { color: colors.text }]}>Chats</Text>
          {totalUnread > 0 && (
            <View
              style={[
                styles.totalBadge,
                { backgroundColor: colors.primaryLight },
              ]}
            >
              <Text style={[styles.totalBadgeText, { color: colors.primary }]}>
                {totalUnread} unread
              </Text>
            </View>
          )}
        </View>

        <Pressable
          onPress={() => router.push("/new-chat")}
          accessibilityLabel="New chat"
          style={({ pressed }) => [
            styles.composeBtn,
            { backgroundColor: colors.primary },
            pressed && { opacity: 0.85 },
          ]}
        >
          <Ionicons name="create-outline" size={20} color="#FFFFFF" />
        </Pressable>
      </View>

      {/* Search */}
      <View style={styles.searchWrapper}>
        <View
          style={[
            styles.searchBar,
            {
              backgroundColor: colors.surfaceSecondary,
              borderColor: colors.border,
            },
          ]}
        >
          <Ionicons name="search" size={18} color={colors.textMuted} />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search chats or messages..."
            placeholderTextColor={colors.textMuted}
            style={[styles.searchInput, { color: colors.text }]}
            returnKeyType="search"
            clearButtonMode="while-editing"
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery("")} hitSlop={8}>
              <Ionicons
                name="close-circle"
                size={18}
                color={colors.textMuted}
              />
            </Pressable>
          )}
        </View>
      </View>

      {/* Filter Chips */}
      <View style={styles.filterRow}>
        {FILTERS.map((item) => {
          const active = filter === item.key;
          return (
            <Pressable
              key={item.key}
              onPress={() => setFilter(item.key)}
              style={[
                styles.chip,
                {
                  backgroundColor: active
                    ? colors.primary
                    : colors.surfaceSecondary,
                },
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  { color: active ? "#FFFFFF" : colors.textSecondary },
                ]}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Chat List */}
      <FlatList
        data={filteredChats}
        keyExtractor={(item) => String(item.id)}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <ChatItem
            chat={item}
            isTyping={typingChatIds.includes(item.id)}
            onPress={() => handleOpenChat(item)}
            onLongPress={() => handleLongPress(item)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons
              name="chatbubbles-outline"
              size={48}
              color={colors.textMuted}
            />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              No conversations found
            </Text>
            <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
              {searchQuery
                ? "Try a different search term or clear your filter."
                : "Tap the compose button above to start a new chat."}
            </Text>
          </View>
        }
        contentContainerStyle={
          filteredChats.length === 0 ? styles.emptyContainer : undefined
        }
      />

      <ChatActionModal
        chat={selectedChat}
        onClose={() => setSelectedChat(null)}
        onTogglePin={togglePin}
        onToggleUnread={toggleUnread}
        onDelete={deleteChat}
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
    paddingTop: 10,
    paddingBottom: 10,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  heading: {
    fontSize: 30,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  totalBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  totalBadgeText: {
    fontSize: 12,
    fontWeight: "700",
  },
  composeBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  searchWrapper: {
    paddingHorizontal: 16,
    paddingBottom: 10,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 12,
    height: 42,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 0,
  },
  filterRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingBottom: 10,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
  },
  chipText: {
    fontSize: 13,
    fontWeight: "600",
  },
  emptyContainer: {
    flexGrow: 1,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    paddingTop: 60,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginTop: 14,
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 6,
    lineHeight: 20,
  },
});
