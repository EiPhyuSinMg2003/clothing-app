import { useAuthStore } from "@/store/authStore";
import React from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Profile() {
  const { logout } = useAuthStore();
  return (
    <SafeAreaView>
      <Text
        onPress={() => {
          logout();
        }}
      >
        Sign Out
      </Text>
    </SafeAreaView>
  );
}
