import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Avatar from "../../components/Avatar";
import MessageBubble from "../../components/MessageBubble";
import TypingIndicator from "../../components/TypingIndicator";
import { useChats } from "../../context/ChatContext";
import { Message } from "../../types/chat";

const QUICK_REPLIES = ["Hey!", "Sounds good 👍", "On my way!", "Let's talk soon"];

export default function ChatDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const chatId = Number(id);

  const {
    chats,
    colors,
    typingChatIds,
    setActiveChatId,
    markAsRead,
    sendMessage,
    deleteMessage,
    clearChatMessages,
  } = useChats();

  const [text, setText] = useState("");
  const [showQuickReplies, setShowQuickReplies] = useState(false);
  const flatListRef = useRef<FlatList<Message>>(null);

  const chat = chats.find((c) => c.id === chatId);
  const isTyping = typingChatIds.includes(chatId);
  const messageCount = chat?.messages.length ?? 0;

  useEffect(() => {
    if (!Number.isNaN(chatId)) {
      setActiveChatId(chatId);
      markAsRead(chatId);
    }
    return () => {
      setActiveChatId(null);
    };
  }, [chatId, markAsRead, setActiveChatId]);

  useEffect(() => {
    if (messageCount > 0 || isTyping) {
      const timer = setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [messageCount, isTyping]);

  if (!chat) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background }]}
      >
        <View style={styles.missingState}>
          <Text style={[styles.missingText, { color: colors.text }]}>
            Conversation not found.
          </Text>
          <Pressable
            onPress={() => router.back()}
            style={[styles.backPill, { backgroundColor: colors.primary }]}
          >
            <Text style={styles.backPillText}>Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const handleSend = (overrideText?: string) => {
    const content = (overrideText ?? text).trim();
    if (!content) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    sendMessage(chat.id, content);
    if (!overrideText) setText("");
    setShowQuickReplies(false);
  };

  const handleMessageLongPress = (msg: Message) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    Alert.alert("Message Options", msg.text, [
      {
        text: "Delete Message",
        style: "destructive",
        onPress: () => deleteMessage(chat.id, msg.id),
      },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  const handleClearChat = () => {
    if (chat.messages.length === 0) return;
    Alert.alert(
      "Clear Conversation",
      `Delete all messages with ${chat.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: () => clearChatMessages(chat.id),
        },
      ]
    );
  };

  const statusText = isTyping
    ? "typing..."
    : chat.isOnline
      ? "online"
      : chat.lastSeen ?? "offline";

  return (
    <SafeAreaView
      edges={["top", "bottom"]}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            backgroundColor: colors.background,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <Pressable
          onPress={() => router.back()}
          hitSlop={10}
          style={styles.backBtn}
        >
          <Ionicons name="chevron-back" size={26} color={colors.primary} />
        </Pressable>

        <Avatar
          name={chat.name}
          initials={chat.avatar}
          size={40}
          isOnline={chat.isOnline}
        />

        <View style={styles.headerInfo}>
          <Text
            style={[styles.headerName, { color: colors.text }]}
            numberOfLines={1}
          >
            {chat.name}
          </Text>
          <Text
            style={[
              styles.headerStatus,
              {
                color: isTyping
                  ? colors.primary
                  : chat.isOnline
                    ? colors.onlineDot
                    : colors.textMuted,
              },
            ]}
          >
            {statusText}
          </Text>
        </View>

        <Pressable onPress={handleClearChat} hitSlop={10}>
          <Ionicons
            name="trash-outline"
            size={20}
            color={
              chat.messages.length > 0 ? colors.textSecondary : colors.textMuted
            }
          />
        </Pressable>
      </View>

      {/* Messages + Input */}
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <FlatList
          ref={flatListRef}
          data={chat.messages}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.messagesList}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item, index }) => {
            const prev = index > 0 ? chat.messages[index - 1] : null;
            const isSameSenderAsPrev = prev?.sender === item.sender;
            return (
              <MessageBubble
                message={item}
                isSameSenderAsPrev={isSameSenderAsPrev}
                onLongPress={() => handleMessageLongPress(item)}
              />
            );
          }}
          ListFooterComponent={isTyping ? <TypingIndicator /> : undefined}
          ListEmptyComponent={
            <View style={styles.emptyChat}>
              <Avatar
                name={chat.name}
                initials={chat.avatar}
                size={68}
                isOnline={chat.isOnline}
              />
              <Text style={[styles.emptyChatName, { color: colors.text }]}>
                {chat.name}
              </Text>
              <Text
                style={[styles.emptyChatHint, { color: colors.textSecondary }]}
              >
                Say hello to start your conversation!
              </Text>
            </View>
          }
        />

        {showQuickReplies && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[
              styles.quickRepliesBar,
              {
                backgroundColor: colors.surface,
                borderTopColor: colors.border,
              },
            ]}
          >
            {QUICK_REPLIES.map((reply) => (
              <Pressable
                key={reply}
                onPress={() => handleSend(reply)}
                style={[
                  styles.quickChip,
                  {
                    backgroundColor: colors.surfaceSecondary,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Text style={[styles.quickChipText, { color: colors.text }]}>
                  {reply}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        )}

        {/* Composer */}
        <View
          style={[
            styles.composer,
            {
              backgroundColor: colors.background,
              borderTopColor: colors.border,
            },
          ]}
        >
          <Pressable
            onPress={() => setShowQuickReplies((prev) => !prev)}
            style={styles.quickToggle}
            hitSlop={8}
          >
            <Ionicons
              name={showQuickReplies ? "flash" : "flash-outline"}
              size={22}
              color={showQuickReplies ? colors.primary : colors.textMuted}
            />
          </Pressable>

          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Message..."
            placeholderTextColor={colors.textMuted}
            multiline
            maxLength={1000}
            style={[
              styles.input,
              {
                backgroundColor: colors.surfaceSecondary,
                color: colors.text,
              },
            ]}
          />

          <Pressable
            onPress={() => handleSend()}
            disabled={!text.trim()}
            style={[
              styles.sendBtn,
              {
                backgroundColor: text.trim()
                  ? colors.primary
                  : colors.surfaceSecondary,
              },
            ]}
          >
            <Ionicons
              name="send"
              size={18}
              color={text.trim() ? "#FFFFFF" : colors.textMuted}
            />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  backBtn: {
    marginRight: 6,
    padding: 2,
  },
  headerInfo: {
    flex: 1,
    marginLeft: 10,
    marginRight: 8,
  },
  headerName: {
    fontSize: 16,
    fontWeight: "700",
  },
  headerStatus: {
    fontSize: 12,
    marginTop: 1,
  },
  messagesList: {
    paddingVertical: 12,
    flexGrow: 1,
  },
  emptyChat: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 60,
    paddingHorizontal: 32,
  },
  emptyChatName: {
    fontSize: 19,
    fontWeight: "700",
    marginTop: 12,
  },
  emptyChatHint: {
    fontSize: 14,
    marginTop: 6,
    textAlign: "center",
  },
  quickRepliesBar: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  quickChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
  },
  quickChipText: {
    fontSize: 13,
    fontWeight: "500",
  },
  composer: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 8,
  },
  quickToggle: {
    height: 40,
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  input: {
    flex: 1,
    minHeight: 40,
    maxHeight: 110,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingTop: Platform.OS === "ios" ? 10 : 8,
    paddingBottom: Platform.OS === "ios" ? 10 : 8,
    fontSize: 15,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  missingState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 14,
  },
  missingText: {
    fontSize: 16,
    fontWeight: "600",
  },
  backPill: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
  },
  backPillText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
