import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import rawChatsData from "../../data/chats.json";
import { DARK_COLORS, LIGHT_COLORS, ThemeColors } from "../constants/theme";
import { AppSettings, Chat, Message, UserProfile } from "../types/chat";
import {
  formatCurrentTime,
  generateSmartReply,
  getInitials,
  normalizeInitialChats,
} from "../utils/chatHelpers";

const STORAGE_KEYS = {
  CHATS: "@chat_app_chats_v1",
  PROFILE: "@chat_app_profile_v1",
  SETTINGS: "@chat_app_settings_v1",
};

const DEFAULT_PROFILE: UserProfile = {
  name: "Alex Morgan",
  status: "Available for chat",
};

const DEFAULT_SETTINGS: AppSettings = {
  darkMode: false,
  autoReply: true,
  readReceipts: true,
};

interface ChatContextValue {
  chats: Chat[];
  profile: UserProfile;
  settings: AppSettings;
  colors: ThemeColors;
  isLoaded: boolean;
  typingChatIds: number[];
  totalUnread: number;
  activeChatId: number | null;
  setActiveChatId: (id: number | null) => void;
  sendMessage: (chatId: number, text: string) => void;
  markAsRead: (chatId: number) => void;
  toggleUnread: (chatId: number) => void;
  togglePin: (chatId: number) => void;
  deleteChat: (chatId: number) => void;
  deleteMessage: (chatId: number, messageId: number) => void;
  clearChatMessages: (chatId: number) => void;
  createChat: (name: string) => number;
  updateProfile: (partial: Partial<UserProfile>) => void;
  updateSettings: (partial: Partial<AppSettings>) => void;
  resetDemoData: () => Promise<void>;
}

const ChatContext = createContext<ChatContextValue | undefined>(undefined);

function getInitialChats(): Chat[] {
  return normalizeInitialChats(rawChatsData as Chat[]);
}

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [chats, setChats] = useState<Chat[]>(getInitialChats);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [isLoaded, setIsLoaded] = useState(false);
  const [typingChatIds, setTypingChatIds] = useState<number[]>([]);
  const [activeChatId, setActiveChatId] = useState<number | null>(null);

  const activeChatIdRef = useRef<number | null>(null);
  const settingsRef = useRef<AppSettings>(DEFAULT_SETTINGS);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    activeChatIdRef.current = activeChatId;
  }, [activeChatId]);

  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  useEffect(() => {
    let mounted = true;
    async function loadPersistedState() {
      try {
        const [savedChats, savedProfile, savedSettings] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.CHATS),
          AsyncStorage.getItem(STORAGE_KEYS.PROFILE),
          AsyncStorage.getItem(STORAGE_KEYS.SETTINGS),
        ]);

        if (!mounted) return;
        if (savedChats) {
          const parsed = JSON.parse(savedChats) as Chat[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setChats(parsed);
          }
        }
        if (savedProfile) {
          setProfile({ ...DEFAULT_PROFILE, ...JSON.parse(savedProfile) });
        }
        if (savedSettings) {
          setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(savedSettings) });
        }
      } catch {
        // Fallback silently to initial data
      } finally {
        if (mounted) setIsLoaded(true);
      }
    }

    loadPersistedState();
    return () => {
      mounted = false;
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    AsyncStorage.setItem(STORAGE_KEYS.CHATS, JSON.stringify(chats)).catch(
      () => {}
    );
  }, [chats, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    AsyncStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile)).catch(
      () => {}
    );
  }, [profile, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings)).catch(
      () => {}
    );
  }, [settings, isLoaded]);

  const sendMessage = useCallback((chatId: number, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const time = formatCurrentTime();
    let contactName = "";

    setChats((prev) => {
      const target = prev.find((c) => c.id === chatId);
      if (!target) return prev;
      contactName = target.name;

      const nextMsgId =
        target.messages.reduce((max, m) => Math.max(max, m.id), 0) + 1;
      const newMessage: Message = {
        id: nextMsgId,
        sender: "me",
        text: trimmed,
        time,
      };

      const updated: Chat = {
        ...target,
        unreadCount: 0,
        messages: [...target.messages, newMessage],
      };

      const others = prev.filter((c) => c.id !== chatId);
      return [updated, ...others];
    });

    if (settingsRef.current.autoReply) {
      const startTypingTimer = setTimeout(() => {
        setTypingChatIds((prev) =>
          prev.includes(chatId) ? prev : [...prev, chatId]
        );
      }, 450);

      const replyTimer = setTimeout(() => {
        setTypingChatIds((prev) => prev.filter((id) => id !== chatId));
        setChats((prev) => {
          const target = prev.find((c) => c.id === chatId);
          if (!target) return prev;

          const replyText = generateSmartReply(
            trimmed,
            contactName || target.name
          );
          const nextMsgId =
            target.messages.reduce((max, m) => Math.max(max, m.id), 0) + 1;
          const replyMessage: Message = {
            id: nextMsgId,
            sender: target.name.split(" ")[0] || target.name,
            text: replyText,
            time: formatCurrentTime(),
          };

          const isViewingThisChat = activeChatIdRef.current === chatId;
          const updated: Chat = {
            ...target,
            isOnline: true,
            unreadCount: isViewingThisChat ? 0 : target.unreadCount + 1,
            messages: [...target.messages, replyMessage],
          };

          const others = prev.filter((c) => c.id !== chatId);
          return [updated, ...others];
        });
      }, 1500);

      timersRef.current.push(startTypingTimer, replyTimer);
    }
  }, []);

  const markAsRead = useCallback((chatId: number) => {
    setChats((prev) =>
      prev.map((c) => (c.id === chatId && c.unreadCount > 0 ? { ...c, unreadCount: 0 } : c))
    );
  }, []);

  const toggleUnread = useCallback((chatId: number) => {
    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId ? { ...c, unreadCount: c.unreadCount > 0 ? 0 : 1 } : c
      )
    );
  }, []);

  const togglePin = useCallback((chatId: number) => {
    setChats((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, pinned: !c.pinned } : c))
    );
  }, []);

  const deleteChat = useCallback((chatId: number) => {
    setChats((prev) => prev.filter((c) => c.id !== chatId));
  }, []);

  const deleteMessage = useCallback((chatId: number, messageId: number) => {
    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId
          ? { ...c, messages: c.messages.filter((m) => m.id !== messageId) }
          : c
      )
    );
  }, []);

  const clearChatMessages = useCallback((chatId: number) => {
    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId ? { ...c, unreadCount: 0, messages: [] } : c
      )
    );
  }, []);

  const createChat = useCallback(
    (name: string): number => {
      const trimmed = name.trim();
      const existing = chats.find(
        (c) => c.name.toLowerCase() === trimmed.toLowerCase()
      );
      if (existing) return existing.id;

      const nextId = chats.reduce((max, c) => Math.max(max, c.id), 0) + 1;
      const newChat: Chat = {
        id: nextId,
        name: trimmed,
        avatar: getInitials(trimmed),
        unreadCount: 0,
        pinned: false,
        isOnline: true,
        lastSeen: "online",
        messages: [],
      };
      setChats((prev) => [newChat, ...prev]);
      return nextId;
    },
    [chats]
  );

  const updateProfile = useCallback((partial: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...partial }));
  }, []);

  const updateSettings = useCallback((partial: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  }, []);

  const resetDemoData = useCallback(async () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setTypingChatIds([]);
    const fresh = getInitialChats();
    setChats(fresh);
    setProfile(DEFAULT_PROFILE);
    setSettings(DEFAULT_SETTINGS);
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.CHATS,
        STORAGE_KEYS.PROFILE,
        STORAGE_KEYS.SETTINGS,
      ]);
    } catch {
      // ignore
    }
  }, []);

  const sortedChats = useMemo(() => {
    const pinned = chats.filter((c) => c.pinned);
    const unpinned = chats.filter((c) => !c.pinned);
    return [...pinned, ...unpinned];
  }, [chats]);

  const totalUnread = useMemo(
    () => chats.reduce((sum, c) => sum + c.unreadCount, 0),
    [chats]
  );

  const colors = settings.darkMode ? DARK_COLORS : LIGHT_COLORS;

  const value = useMemo<ChatContextValue>(
    () => ({
      chats: sortedChats,
      profile,
      settings,
      colors,
      isLoaded,
      typingChatIds,
      totalUnread,
      activeChatId,
      setActiveChatId,
      sendMessage,
      markAsRead,
      toggleUnread,
      togglePin,
      deleteChat,
      deleteMessage,
      clearChatMessages,
      createChat,
      updateProfile,
      updateSettings,
      resetDemoData,
    }),
    [
      sortedChats,
      profile,
      settings,
      colors,
      isLoaded,
      typingChatIds,
      totalUnread,
      activeChatId,
      sendMessage,
      markAsRead,
      toggleUnread,
      togglePin,
      deleteChat,
      deleteMessage,
      clearChatMessages,
      createChat,
      updateProfile,
      updateSettings,
      resetDemoData,
    ]
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChats() {
  const ctx = useContext(ChatContext);
  if (!ctx) {
    throw new Error("useChats must be used within a ChatProvider");
  }
  return ctx;
}
