import { useAuthStore } from "@/store/authStore";
import { router } from "expo-router";
import React from "react";
import { Text, View } from "react-native";
import { OtpInput } from "react-native-otp-entry";
import { SafeAreaView } from "react-native-safe-area-context";

const OtpScreen = () => {
  const { setPasswordScreen } = useAuthStore();

  const handleOtpFilled = (otp: string) => {
    console.log(`OTP is ${otp}`);
    setPasswordScreen();
    router.navigate("/verify/password");
  };
  return (
    <SafeAreaView>
      <Text>Verify OTP Screen</Text>
      <View
        style={{
          width: "80%",
          marginTop: 30,
          alignItems: "center",
          marginLeft: 30,
        }}
      >
        <OtpInput
          numberOfDigits={6}
          //onTextChange={(text) => console.log(text)}
          focusColor="green"
          type="numeric"
          //secureTextEntry={false}
          onFilled={handleOtpFilled}
        />
      </View>
    </SafeAreaView>
  );
};

export default OtpScreen;
