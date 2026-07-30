// src/store/slices/userSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../../types';
import { MOCK_USER } from '../../constants';

interface UserState {
  data:            User | null;
  isAuthenticated: boolean;
  isBiometricEnabled: boolean;
}

const initialState: UserState = {
  data:               MOCK_USER,
  isAuthenticated:    false,
  isBiometricEnabled: true,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.data = action.payload;
    },
    setAuthenticated: (state, action: PayloadAction<boolean>) => {
      state.isAuthenticated = action.payload;
    },
    toggleBiometric: (state) => {
      state.isBiometricEnabled = !state.isBiometricEnabled;
    },
  },
});

export const { setUser, setAuthenticated, toggleBiometric } = userSlice.actions;
export default userSlice.reducer;