import CustomButton from "@/components/CustomButton";
import { colors, spacingX, spacingY } from "@/constants/theme";
import { useAuth } from "@/contexts/authContext";
import { scale, verticalScale } from "@/utils/styling";
import { useNavigation } from "expo-router";
import React, { useEffect } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";

const Home = () => {
  const navigation = useNavigation();
  const { user } = useAuth();

  const { logOut } = useAuth();

  const handleLogout = async () => {
    try {
      await logOut();
    } catch (error: any) {
      console.log("Unexpected error has occurred: ", error);
    }
  };

  const showLogoutAlert = () => {
    Alert.alert("Confirm", "Are you sure you want to logout?", [
      {
        text: "Cancel",
        onPress: () => console.log("cancel logout"),
        style: "cancel",
      },
      {
        text: "Logout",
        onPress: () => handleLogout(),
        style: "destructive",
      },
    ]);
  };

  useEffect(() => {
    navigation.setOptions({ gestureEnabled: false });
    //  Re-enable gesture when component unmounts
    return () => {
      navigation.setOptions({ gestureEnabled: true });
    };
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View
        style={{
          flex: 1,
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: verticalScale(28), fontWeight: "600" }}>
          Hello {user?.name}
        </Text>
        <Text style={{ fontSize: verticalScale(18) }}>{user?.email}</Text>
      </View>
      <View style={styles.footer}>
        <CustomButton
          onPress={showLogoutAlert}
          style={{
            backgroundColor: colors.primary,
            height: verticalScale(56),
            width: verticalScale(200),
          }}
        >
          <Text style={{ color: colors.white }}>Logout</Text>
        </CustomButton>
      </View>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  footer: {
    position: "absolute",
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    paddingHorizontal: spacingX._20,
    gap: scale(12),
    paddingTop: spacingY._15,
    borderTopColor: colors.neutral200,
    marginBottom: spacingY._10,
    borderTopWidth: 1,
    bottom: 10,
    alignSelf: "center",
  },
});
