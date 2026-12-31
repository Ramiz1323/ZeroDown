import { createSlice } from "@reduxjs/toolkit";

const notificationsSlice = createSlice({
  name: "notifications",
  initialState: {
    status: "disconnected",
    connectedTo: null,
    connectionError: null,
    events: [],
  },
  reducers: {
    setConnecting: (state) => {
      state.status = "connecting";
      state.connectionError = null;
    },
    setConnectedInstance: (state, action) => {
      state.status = "connected";
      state.connectedTo = action.payload;
      state.connectionError = null;
    },
    addNotification: (state, action) => {
      state.events = [action.payload, ...state.events].slice(0, 15);
    },
    setDisconnected: (state) => {
      state.status = "disconnected";
      state.connectedTo = null;
    },
    setConnectionError: (state, action) => {
      state.status = "error";
      state.connectedTo = null;
      state.connectionError = action.payload;
    },
  },
});

export const {
  setConnecting,
  setConnectedInstance,
  addNotification,
  setDisconnected,
  setConnectionError,
} = notificationsSlice.actions;
export default notificationsSlice.reducer;
