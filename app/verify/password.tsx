import { useAuthStore } from "@/store/authStore";
import { router } from "expo-router";
import React from "react";
import { Button, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Password = () => {
  const { login } = useAuthStore();

  const handleLogin = () => {
    login();
    router.navigate("/");
  };
  return (
    <SafeAreaView>
      <Text>password screen</Text>
      <Button title="Submit" onPress={handleLogin}></Button>
    </SafeAreaView>
  );
};

export default Password;
