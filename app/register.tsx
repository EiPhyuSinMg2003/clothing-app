import { useAuthStore } from "@/store/authStore";

import { Link, useRouter } from "expo-router";
import React from "react";
import { Button, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Register = () => {
  const { setOtpScreen } = useAuthStore();
  const router = useRouter();
  const handleOtpScreen = () => {
    setOtpScreen();
    router.push("/verify");
  };
  return (
    <SafeAreaView>
      <Text>Register</Text>
      <Link href="/login">Login</Link>
      <Button title="Go to OTP SCcreen" onPress={handleOtpScreen}></Button>
    </SafeAreaView>
  );
};

export default Register;
