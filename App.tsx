// App.tsx
import React from "react";
import { StatusBar } from "expo-status-bar";
import { Provider } from "react-redux";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { store } from "./src/store";

// Screens
import SplashScreen from "./app/auth/SplashScreen";
import OnboardingScreen from "./app/auth/OnboardingScreen";
import BiometricScreen from "./app/auth/BiometricScreen";
import MainTabs from "./app/main/MainTabs";
import SendMoneyStack from "./app/main/SendMoneyStack";

const Stack = createNativeStackNavigator();
const client = new QueryClient();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <Provider store={store}>
          <QueryClientProvider client={client}>
            <NavigationContainer>
              <StatusBar style="light" />
              <Stack.Navigator
                initialRouteName="Splash"
                screenOptions={{ headerShown: false }}
              >
                <Stack.Screen name="Splash" component={SplashScreen} />
                <Stack.Screen name="Onboarding" component={OnboardingScreen} />
                <Stack.Screen name="Biometric" component={BiometricScreen} />
                <Stack.Screen name="Main" component={MainTabs} />
                <Stack.Screen name="SendMoneyFlow" component={SendMoneyStack} />
              </Stack.Navigator>
            </NavigationContainer>
          </QueryClientProvider>
        </Provider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
