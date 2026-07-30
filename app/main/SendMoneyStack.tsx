// app/main/SendMoneyStack.tsx
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SendMoneyScreen from "./SendMoneyScreen";
import EnterAmountScreen from "./EnterAmountScreen";
import ConfirmPaymentScreen from "./ConfirmPaymentScreen";

const Stack = createNativeStackNavigator();

export default function SendMoneyStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SendMoney" component={SendMoneyScreen} />
      <Stack.Screen name="EnterAmount" component={EnterAmountScreen} />
      <Stack.Screen name="ConfirmPayment" component={ConfirmPaymentScreen} />
    </Stack.Navigator>
  );
}
