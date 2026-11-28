export interface ThemeColors {
  background: string;
  surface: string;
  surfaceSecondary: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  primary: string;
  primaryLight: string;
  unreadBadge: string;
  onlineDot: string;
  sentBubble: string;
  sentText: string;
  receivedBubble: string;
  receivedText: string;
  danger: string;
  overlay: string;
}

export const LIGHT_COLORS: ThemeColors = {
  background: "#FFFFFF",
  surface: "#F8FAFC",
  surfaceSecondary: "#F1F5F9",
  text: "#0F172A",
  textSecondary: "#475569",
  textMuted: "#94A3B8",
  border: "#E2E8F0",
  primary: "#2563EB",
  primaryLight: "#EFF6FF",
  unreadBadge: "#16A34A",
  onlineDot: "#22C55E",
  sentBubble: "#2563EB",
  sentText: "#FFFFFF",
  receivedBubble: "#F1F5F9",
  receivedText: "#0F172A",
  danger: "#DC2626",
  overlay: "rgba(15, 23, 42, 0.45)",
};

export const DARK_COLORS: ThemeColors = {
  background: "#0B1120",
  surface: "#111827",
  surfaceSecondary: "#1E293B",
  text: "#F8FAFC",
  textSecondary: "#CBD5E1",
  textMuted: "#64748B",
  border: "#1E293B",
  primary: "#3B82F6",
  primaryLight: "#1E3A8A",
  unreadBadge: "#22C55E",
  onlineDot: "#22C55E",
  sentBubble: "#2563EB",
  sentText: "#FFFFFF",
  receivedBubble: "#1E293B",
  receivedText: "#F8FAFC",
  danger: "#EF4444",
  overlay: "rgba(0, 0, 0, 0.65)",
};

export const AVATAR_PALETTE = [
  "#2563EB",
  "#7C3AED",
  "#DB2777",
  "#EA580C",
  "#0D9488",
  "#0284C7",
  "#4F46E5",
  "#059669",
];
