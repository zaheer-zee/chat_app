export interface Message {
  id: number;
  sender: string; // "me" or contact first name
  text: string;
  time: string;
}

export interface Chat {
  id: number;
  name: string;
  avatar: string;
  unreadCount: number;
  pinned?: boolean;
  isOnline?: boolean;
  lastSeen?: string;
  messages: Message[];
}

export interface UserProfile {
  name: string;
  status: string;
}

export interface AppSettings {
  darkMode: boolean;
  autoReply: boolean;
  readReceipts: boolean;
}

export type ChatFilter = "all" | "unread" | "pinned";
