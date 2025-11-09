import { useAuthStore } from "@/store/authStore";
import { Link } from "expo-router";

import { Text, View } from "react-native";

export default function LogIn() {
  const { login } = useAuthStore();
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Register Screen</Text>
      <Text
        style={{ fontSize: 24, marginBottom: 20 }}
        onPress={() => {
          login();
        }}
      >
        Sign In
      </Text>
      <Link href="/register">Register</Link>
    </View>
  );
}
