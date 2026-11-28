import React, { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import Avatar from "../../components/Avatar";
import { useChats } from "../../context/ChatContext";
import { getInitials } from "../../utils/chatHelpers";

export default function SettingsScreen() {
  const {
    profile,
    settings,
    colors,
    chats,
    updateProfile,
    updateSettings,
    resetDemoData,
  } = useChats();

  const [editingProfile, setEditingProfile] = useState(false);
  const [nameInput, setNameInput] = useState(profile.name);
  const [statusInput, setStatusInput] = useState(profile.status);

  const handleSaveProfile = () => {
    const trimmedName = nameInput.trim();
    if (!trimmedName) {
      Alert.alert("Name required", "Display name cannot be empty.");
      return;
    }
    updateProfile({
      name: trimmedName,
      status: statusInput.trim() || "Available for chat",
    });
    setEditingProfile(false);
  };

  const handleReset = () => {
    Alert.alert(
      "Reset Demo Data",
      "Restore all original conversations, profile, and settings?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            await resetDemoData();
            setNameInput("Alex Morgan");
            setStatusInput("Available for chat");
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView
      edges={["top"]}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.heading, { color: colors.text }]}>Settings</Text>

        {/* Profile Card */}
        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.profileRow}>
            <Avatar
              name={profile.name}
              initials={getInitials(profile.name)}
              size={60}
              isOnline
            />
            <View style={styles.profileInfo}>
              <Text style={[styles.profileName, { color: colors.text }]}>
                {profile.name}
              </Text>
              <Text
                style={[styles.profileStatus, { color: colors.textSecondary }]}
              >
                {profile.status}
              </Text>
            </View>
            <Pressable
              onPress={() => {
                setNameInput(profile.name);
                setStatusInput(profile.status);
                setEditingProfile((prev) => !prev);
              }}
              style={[
                styles.editBtn,
                { backgroundColor: colors.primaryLight },
              ]}
            >
              <Text style={[styles.editBtnText, { color: colors.primary }]}>
                {editingProfile ? "Cancel" : "Edit"}
              </Text>
            </Pressable>
          </View>

          {editingProfile && (
            <View
              style={[styles.editForm, { borderTopColor: colors.border }]}
            >
              <Text style={[styles.label, { color: colors.textSecondary }]}>
                Display Name
              </Text>
              <TextInput
                value={nameInput}
                onChangeText={setNameInput}
                placeholder="Your name"
                placeholderTextColor={colors.textMuted}
                style={[
                  styles.input,
                  {
                    color: colors.text,
                    backgroundColor: colors.background,
                    borderColor: colors.border,
                  },
                ]}
              />

              <Text style={[styles.label, { color: colors.textSecondary }]}>
                Status Message
              </Text>
              <TextInput
                value={statusInput}
                onChangeText={setStatusInput}
                placeholder="Your status"
                placeholderTextColor={colors.textMuted}
                style={[
                  styles.input,
                  {
                    color: colors.text,
                    backgroundColor: colors.background,
                    borderColor: colors.border,
                  },
                ]}
              />

              <Pressable
                onPress={handleSaveProfile}
                style={[styles.saveBtn, { backgroundColor: colors.primary }]}
              >
                <Text style={styles.saveBtnText}>Save Profile</Text>
              </Pressable>
            </View>
          )}
        </View>

        {/* Preferences */}
        <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>
          PREFERENCES
        </Text>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={[styles.settingRow, { borderBottomColor: colors.border }]}>
            <View style={styles.settingLeft}>
              <Ionicons name="moon-outline" size={20} color={colors.primary} />
              <View>
                <Text style={[styles.settingTitle, { color: colors.text }]}>
                  Dark Mode
                </Text>
                <Text
                  style={[styles.settingDesc, { color: colors.textSecondary }]}
                >
                  Use dark theme across all screens
                </Text>
              </View>
            </View>
            <Switch
              value={settings.darkMode}
              onValueChange={(val) => updateSettings({ darkMode: val })}
              trackColor={{ false: colors.border, true: colors.primary }}
            />
          </View>

          <View style={[styles.settingRow, { borderBottomColor: colors.border }]}>
            <View style={styles.settingLeft}>
              <Ionicons
                name="chatbubble-ellipses-outline"
                size={20}
                color={colors.primary}
              />
              <View>
                <Text style={[styles.settingTitle, { color: colors.text }]}>
                  Simulated Replies
                </Text>
                <Text
                  style={[styles.settingDesc, { color: colors.textSecondary }]}
                >
                  Contacts reply automatically when you message
                </Text>
              </View>
            </View>
            <Switch
              value={settings.autoReply}
              onValueChange={(val) => updateSettings({ autoReply: val })}
              trackColor={{ false: colors.border, true: colors.primary }}
            />
          </View>

          <View style={[styles.settingRow, styles.lastRow]}>
            <View style={styles.settingLeft}>
              <Ionicons
                name="checkmark-done-outline"
                size={20}
                color={colors.primary}
              />
              <View>
                <Text style={[styles.settingTitle, { color: colors.text }]}>
                  Read Receipts
                </Text>
                <Text
                  style={[styles.settingDesc, { color: colors.textSecondary }]}
                >
                  Show delivery checkmarks on sent messages
                </Text>
              </View>
            </View>
            <Switch
              value={settings.readReceipts}
              onValueChange={(val) => updateSettings({ readReceipts: val })}
              trackColor={{ false: colors.border, true: colors.primary }}
            />
          </View>
        </View>

        {/* Data & Stats */}
        <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>
          STORAGE & DATA
        </Text>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={[styles.settingRow, { borderBottomColor: colors.border }]}>
            <View style={styles.settingLeft}>
              <Ionicons
                name="stats-chart-outline"
                size={20}
                color={colors.textSecondary}
              />
              <Text style={[styles.settingTitle, { color: colors.text }]}>
                Active Conversations
              </Text>
            </View>
            <Text style={[styles.statValue, { color: colors.textSecondary }]}>
              {chats.length}
            </Text>
          </View>

          <Pressable
            onPress={handleReset}
            style={({ pressed }) => [
              styles.settingRow,
              styles.lastRow,
              pressed && { opacity: 0.7 },
            ]}
          >
            <View style={styles.settingLeft}>
              <Ionicons
                name="refresh-outline"
                size={20}
                color={colors.danger}
              />
              <Text style={[styles.settingTitle, { color: colors.danger }]}>
                Reset Demo Data
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={colors.textMuted}
            />
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  heading: {
    fontSize: 30,
    fontWeight: "800",
    letterSpacing: -0.5,
    marginBottom: 16,
  },
  card: {
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: "hidden",
    marginBottom: 20,
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  profileInfo: {
    flex: 1,
    marginLeft: 14,
  },
  profileName: {
    fontSize: 18,
    fontWeight: "700",
  },
  profileStatus: {
    fontSize: 14,
    marginTop: 2,
  },
  editBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 12,
  },
  editBtnText: {
    fontSize: 13,
    fontWeight: "600",
  },
  editForm: {
    padding: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 12,
  },
  saveBtn: {
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 4,
  },
  saveBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.6,
    marginBottom: 8,
    marginLeft: 4,
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 12,
    marginRight: 12,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: "600",
  },
  settingDesc: {
    fontSize: 12,
    marginTop: 2,
  },
  statValue: {
    fontSize: 15,
    fontWeight: "600",
  },
});
