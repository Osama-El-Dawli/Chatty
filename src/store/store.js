import { configureStore } from '@reduxjs/toolkit';
import userReducer from '../features/auth/redux/userSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
  },
});
