// app/main/TransactionsStack.tsx
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import TransactionHistoryScreen from "./TransactionHistoryScreen";
import TransactionDetailScreen from "../shared/TransactionDetailScreen";

const Stack = createNativeStackNavigator();

export default function TransactionsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="TransactionsList"
        component={TransactionHistoryScreen}
      />
      <Stack.Screen
        name="TransactionDetail"
        component={TransactionDetailScreen}
      />
    </Stack.Navigator>
  );
}
