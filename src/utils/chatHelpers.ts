import { AVATAR_PALETTE } from "../constants/theme";
import { Chat } from "../types/chat";

export function formatCurrentTime(date: Date = new Date()): string {
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  if (hours === 0) hours = 12;
  const hh = hours < 10 ? `0${hours}` : `${hours}`;
  const mm = minutes < 10 ? `0${minutes}` : `${minutes}`;
  return `${hh}:${mm} ${ampm}`;
}

export function getAvatarColor(seed: string | number): string {
  const str = String(seed);
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % AVATAR_PALETTE.length;
  return AVATAR_PALETTE[index];
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const LAST_SEEN_OPTIONS = [
  "last seen recently",
  "last seen 5m ago",
  "last seen 1h ago",
  "last seen today",
];

export function normalizeInitialChats(rawChats: Chat[]): Chat[] {
  return rawChats.map((chat, idx) => ({
    ...chat,
    pinned: chat.pinned ?? false,
    isOnline: chat.isOnline ?? idx % 3 === 0,
    lastSeen:
      chat.lastSeen ?? LAST_SEEN_OPTIONS[idx % LAST_SEEN_OPTIONS.length],
  }));
}

export function generateSmartReply(
  userText: string,
  contactName: string
): string {
  const lower = userText.toLowerCase().trim();
  const firstName = contactName.split(" ")[0] || contactName;

  if (/\b(hi|hello|hey|yo|sup|morning|evening)\b/.test(lower)) {
    return `Hey! Good to hear from you. How's your day going?`;
  }
  if (/\b(thanks|thank you|thx|ty)\b/.test(lower)) {
    return `Anytime! Let me know if you need anything else.`;
  }
  if (/\b(meet|meeting|call|zoom|sync|schedule|time)\b/.test(lower)) {
    return `Sounds good! I'm free later today — just ping me 10 mins before.`;
  }
  if (/\b(code|bug|app|ui|react|expo|project|notes|build)\b/.test(lower)) {
    return `Got it! I'll take a look at the latest changes and follow up shortly.`;
  }
  if (lower.endsWith("?")) {
    return `Good question! Let me double-check and get back to you in a bit.`;
  }
  const genericReplies = [
    `Makes sense! Thanks for letting me know.`,
    `Awesome, appreciate the update!`,
    `Got it, ${firstName} here — I'll keep that in mind.`,
    `Sounds like a plan!`,
  ];
  return genericReplies[userText.length % genericReplies.length];
}
