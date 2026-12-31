import { io } from "socket.io-client";

let socket = null;

export function connectNotificationsSocket({
  onWelcome,
  onNotification,
  onDisconnect,
  onError,
}) {
  if (socket) return socket;

  socket = io("/", {
    transports: ["polling", "websocket"],
    withCredentials: true,
  });

  socket.on("server:welcome", onWelcome);
  socket.on("server:notification", onNotification);
  socket.on("disconnect", onDisconnect);
  socket.on("connect_error", onError);

  return socket;
}

export function emitPingNotification(message) {
  if (!socket?.connected) return false;
  socket.emit("client:ping", { message });
  return true;
}

export function disconnectNotificationsSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}