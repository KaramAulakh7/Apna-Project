import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import local_storage from "../localStorage";
import { User } from "../../models/user.model";

interface AuthState {
  token: string | null;
  user: User | null;
}
const initialState: AuthState = {
  token: local_storage.getItem("accessToken")
    ? local_storage.getItem("accessToken")
    : null,
  user: local_storage.getItem("user") ? local_storage.getItem("user") : null,
};
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setToken: (state, { payload: token }) => ({ ...state, token: token }),
    setUser: (
      _state,
      action: PayloadAction<{ accessToken: string; user: any }>
    ) => {
      local_storage.setItem("accessToken", action.payload.accessToken);
      local_storage.setItem("user", action.payload.user);
      return {
        token: action.payload.accessToken,
        user: action.payload.user,
      };
    },
    setLogout: (state) => {
      local_storage.clear();
      state.token = null;
      state.user = null;
    },
  },
});
export const { setLogout, setUser, setToken } = authSlice.actions;
export default authSlice;