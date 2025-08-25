import CustomButton from "@/components/CustomButton";
import Input from "@/components/Input";
import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import { useAuth } from "@/contexts/authContext";
import { validateLogIn } from "@/services/authService";
import { LoginProps } from "@/types/types";
import { verticalScale } from "@/utils/styling";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Alert,
  Dimensions,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

const Login = () => {
  const router = useRouter();
  const emailRef = useRef("");
  const passwordRef = useRef("");

  const { logIn } = useAuth();

  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async () => {
    let data: LoginProps = {
      email: emailRef.current,
      password: passwordRef.current,
    };
    let result = await validateLogIn(data);
    if (!result.success) {
      Alert.alert("Registration Error", result.message);
      return;
    }

    try {
      await logIn(emailRef.current, passwordRef.current);
    } catch (error: any) {
      console.log("Unexpected error has occurred: ", error);
      Alert.alert("Login Error", error);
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
                    Welcome back
                  </Text>
                  <Text
                    style={{
                      color: colors.neutral600,
                      fontSize: verticalScale(16),
                      fontWeight: "400",
                    }}
                  >
                    We are happy to see you!
                  </Text>
                </View>
                <Input
                  placeholder="Enter your email"
                  autoCapitalize="none"
                  onChangeText={(value: string) => (emailRef.current = value)}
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
                      Login
                    </Text>
                  </CustomButton>

                  <View style={styles.footer}>
                    <Text>Don&apos;t have an account?</Text>
                    <Pressable onPress={() => router.push("/(auth)/signup")}>
                      <Text
                        style={{
                          fontWeight: "bold",
                          color: colors.primary,
                        }}
                      >
                        Sign up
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

export default Login;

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
