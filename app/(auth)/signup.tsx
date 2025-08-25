import CustomButton from "@/components/CustomButton";
import Input from "@/components/Input";
import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import { useAuth } from "@/contexts/authContext";
import { validateSignIn } from "@/services/authService";
import { SignInProps } from "@/types/types";
import { verticalScale } from "@/utils/styling";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Alert,
  Dimensions,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

const SignUp = () => {
  const nameRef = useRef("");
  const emailRef = useRef("");
  const passwordRef = useRef("");

  const { signUp } = useAuth();

  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async () => {
    let data: SignInProps = {
      name: nameRef.current,
      email: emailRef.current,
      password: passwordRef.current,
      isLogin: true,
    };

    let isValid = await validateSignIn(data);
    if (!isValid.success) {
      Alert.alert("Registration Error", isValid.message);
      return;
    }

    try {
      await signUp(emailRef.current, passwordRef.current, nameRef.current);
    } catch (error: any) {
      console.log("Registration error: ", error);
      Alert.alert("Registration Error", "Unexpected error has occurred.");
      return;
    }
  };
  return (
    <LinearGradient
      colors={["#700314", "#CCCCCC"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 2 }}
      style={styles.container}
    >
      <SafeAreaView>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={styles.content}>
              <ScrollView
                contentContainerStyle={styles.form}
                showsVerticalScrollIndicator={false}
              >
                <View style={{ gap: spacingY._10, marginBottom: spacingY._15 }}>
                  <Text
                    style={{ fontSize: verticalScale(28), fontWeight: "600" }}
                  >
                    Getting Started
                  </Text>
                  <Text
                    style={{
                      color: colors.neutral600,
                      fontSize: verticalScale(16),
                      fontWeight: "400",
                    }}
                  >
                    Create an account to continue
                  </Text>
                </View>
                <Input
                  placeholder="Enter your name"
                  onChangeText={(value: string) => (nameRef.current = value)}
                />
                <Input
                  placeholder="Enter your email"
                  onChangeText={(value: string) => (emailRef.current = value)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
                <Input
                  placeholder="Enter your password"
                  onChangeText={(value: string) =>
                    (passwordRef.current = value)
                  }
                  isPassword
                  secureTextEntry={!showPassword}
                  setShowPassword={setShowPassword}
                />
                <View style={{ marginTop: spacingY._25, gap: spacingY._15 }}>
                  <CustomButton onPress={handleSubmit}>
                    <Text style={{ color: colors.white, fontWeight: "bold" }}>
                      Sign up
                    </Text>
                  </CustomButton>

                  <View style={styles.footer}>
                    <Text>Already have an account?</Text>
                    <Pressable onPress={() => router.push("/(auth)/login")}>
                      <Text
                        style={{
                          fontWeight: "bold",
                          color: colors.primary,
                        }}
                      >
                        Login
                      </Text>
                    </Pressable>
                  </View>
                </View>
              </ScrollView>
            </View>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
  },
  content: {
    flex: 1,
    backgroundColor: colors.white,
    borderTopLeftRadius: radius._50,
    borderTopRightRadius: radius._50,
    borderCurve: "continuous",
    paddingHorizontal: spacingX._20,
    paddingTop: spacingY._20,
    paddingBottom: 0,
    width: width * 0.98,
  },
  header: {
    paddingHorizontal: spacingX._20,
    paddingTop: spacingY._15,
    paddingBottom: spacingY._25,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  form: {
    gap: spacingY._15,
    marginTop: spacingY._20,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
  },
});
