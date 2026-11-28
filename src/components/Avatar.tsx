import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useChats } from "../context/ChatContext";
import { getAvatarColor } from "../utils/chatHelpers";

interface AvatarProps {
  name: string;
  initials: string;
  size?: number;
  isOnline?: boolean;
}

export default function Avatar({
  name,
  initials,
  size = 50,
  isOnline = false,
}: AvatarProps) {
  const { colors } = useChats();
  const bg = getAvatarColor(name);
  const dotSize = Math.max(10, Math.round(size * 0.26));

  return (
    <View style={[styles.wrapper, { width: size, height: size }]}>
      <View
        style={[
          styles.circle,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: bg,
          },
        ]}
      >
        <Text style={[styles.initials, { fontSize: Math.round(size * 0.36) }]}>
          {initials}
        </Text>
      </View>

      {isOnline && (
        <View
          style={[
            styles.onlineDot,
            {
              width: dotSize,
              height: dotSize,
              borderRadius: dotSize / 2,
              backgroundColor: colors.onlineDot,
              borderColor: colors.background,
            },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "relative",
  },
  circle: {
    justifyContent: "center",
    alignItems: "center",
  },
  initials: {
    color: "#FFFFFF",
    fontWeight: "700",
    letterSpacing: 0.4,
  },
  onlineDot: {
    position: "absolute",
    bottom: 0,
    right: 0,
    borderWidth: 2,
  },
});
