import React, { useEffect, useState } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { useChats } from "../context/ChatContext";

export default function TypingIndicator() {
  const { colors } = useChats();
  const [dots] = useState(() => [
    new Animated.Value(0.3),
    new Animated.Value(0.3),
    new Animated.Value(0.3),
  ]);

  useEffect(() => {
    const animateDot = (dot: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(dot, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(dot, {
            toValue: 0.3,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.delay(300),
        ])
      );

    const animations = dots.map((dot, idx) => animateDot(dot, idx * 160));
    animations.forEach((a) => a.start());

    return () => {
      animations.forEach((a) => a.stop());
    };
  }, [dots]);

  return (
    <View style={styles.row}>
      <View
        style={[
          styles.bubble,
          { backgroundColor: colors.receivedBubble },
        ]}
      >
        {dots.map((dot, idx) => (
          <Animated.View
            key={idx}
            style={[
              styles.dot,
              {
                backgroundColor: colors.textMuted,
                opacity: dot,
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    paddingHorizontal: 14,
    marginTop: 10,
  },
  bubble: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 18,
    borderBottomLeftRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 5,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
});
