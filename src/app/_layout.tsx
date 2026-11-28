import React from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ChatProvider, useChats } from "../context/ChatContext";

function RootNavigator() {
  const { settings, colors } = useChats();

  return (
    <>
      <StatusBar style={settings.darkMode ? "light" : "dark"} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="chat/[id]"
          options={{
            animation: "slide_from_right",
          }}
        />
        <Stack.Screen
          name="new-chat"
          options={{
            presentation: "modal",
            animation: "slide_from_bottom",
          }}
        />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ChatProvider>
        <RootNavigator />
      </ChatProvider>
    </SafeAreaProvider>
  );
}
