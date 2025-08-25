import { colors } from "@/constants/theme";
import { AuthProvider } from "@/contexts/authContext";
import { Ionicons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import { TouchableOpacity } from "react-native";

const StackLayout = () => {
  const router = useRouter();
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen
        name="(auth)/login"
        options={{
          title: "",
          headerBackVisible: false,
          headerBackTitle: "",
          headerShadowVisible: false,
          headerStyle: { backgroundColor: colors.primary },
        }}
      />
      <Stack.Screen
        name="(auth)/signup"
        options={{
          title: "",
          headerBackTitle: "",
          headerShadowVisible: false,
          headerStyle: { backgroundColor: colors.primary },
          headerLeft: () => (
            <TouchableOpacity onPress={router.back}>
              <Ionicons name="arrow-back" size={34} color={colors.white} />
            </TouchableOpacity>
          ),
        }}
      />
      <Stack.Screen
        name="(main)/home"
        options={{
          title: "",
          headerBackVisible: false,
          headerBackTitle: "",
          headerShadowVisible: false,
          headerStyle: { backgroundColor: colors.primary },
        }}
      />
    </Stack>
  );
};

const RootLayout = () => {
  return (
    <AuthProvider>
      <StackLayout />
    </AuthProvider>
  );
};

export default RootLayout;
