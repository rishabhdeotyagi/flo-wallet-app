// Add this to each screen file temporarily
// app/auth/SplashScreen.tsx
import React from 'react';
import { View, Text } from 'react-native';
export default function TransactionHistoryScreen() {
    return <View style={{ flex: 1, backgroundColor: '#0A0A0F', alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: '#fff' }}>Splash</Text></View>;
}