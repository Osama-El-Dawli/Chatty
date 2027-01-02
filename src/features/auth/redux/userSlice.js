import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: { uid: null, name: null, email: null },
  reducers: {
    setUser: (state, action) => {
      const { uid, email, name } = action.payload;
      state.name = name;
      state.uid = uid;
      state.email = email;
    },
    clearUser: state => {
      state.email = null;
      state.name = null;
      state.uid = null;
    },
  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
