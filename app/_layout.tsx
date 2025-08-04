import { Stack } from "expo-router";
import { SafeAreaView, StatusBar } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
  <SafeAreaProvider>
  <SafeAreaView style={{ flex: 1, backgroundColor: "red" }}>
    <StatusBar backgroundColor="#BBF7D0" barStyle="dark-content" />
    <Stack
      screenOptions={{
        animation: 'fade',
        // contentStyle: { backgroundColor: Colors.background },
        headerShown: false,
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="index" />
    </Stack>
  </SafeAreaView>
</SafeAreaProvider>
  )
}
