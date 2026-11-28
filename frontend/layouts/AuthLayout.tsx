import { ThemedView } from "@/components/ThemedView";
import { Colors } from "@/constants/Colors";
import { BlurView } from "expo-blur";
import { Slot } from "expo-router";
import { Platform, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function AuthLayout() {
  // TODO: if first time show onboarding then register
  // else show sign-in
  const insets = useSafeAreaInsets();

  return (
    <ThemedView
      type="middle"
      style={{
        flex: 1,
        paddingTop: insets.top,
        backgroundColor: Colors.light.background,
      }}
    >
      <View
        style={{
          flex: 1,
          width: "100%",
          maxWidth: 500,
          backgroundColor: "#FFF",
        }}
      >
        {/*{Platform.OS === "web" && (
          <View
            style={{
              position: "absolute",
              left: "10%",
              width: "80%",
              height: 8,
              backgroundColor: "#f2ffeb92",
            }}
          />
        )}*/}
        <View
          style={{
            flex: 1,
            width: "100%",
            backgroundColor: "#ffffff00",
          }}
        >
          <BlurView
            intensity={999}
            pointerEvents="none"
            style={StyleSheet.absoluteFill}
          />
          <Slot />
        </View>
      </View>
    </ThemedView>
  );
}
