import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addNotification,
  setConnectedInstance,
  setConnecting,
  setConnectionError,
  setDisconnected,
} from "../notifications.slice";
import {
  connectNotificationsSocket,
  disconnectNotificationsSocket,
  emitPingNotification,
} from "../notifications.socket";
import NotificationList from "../components/NotificationList";

const NotificationsPage = () => {
  const dispatch = useDispatch();
  const { status, connectedTo, connectionError, events } = useSelector(
    (state) => state.notifications,
  );

  useEffect(() => {
    dispatch(setConnecting());
    connectNotificationsSocket({
      onWelcome: (welcome) => dispatch(setConnectedInstance(welcome.instance)),
      onNotification: (notification) => dispatch(addNotification(notification)),
      onDisconnect: () => dispatch(setDisconnected()),
      onError: (error) =>
        dispatch(setConnectionError(error.message || "Unable to connect")),
    });

    return disconnectNotificationsSocket;
  }, [dispatch]);

  function handleSendPing() {
    emitPingNotification(
      `Broadcast test at ${new Date().toLocaleTimeString()}`,
    );
  }

  return (
    <section>
      <h2>Real-Time Socket.IO Notifications</h2>
      <p>
        Socket status: <strong>{status}</strong>
        {status === "connected" && (
          <>
            {" "}Connected to instance: <strong>{connectedTo}</strong>
          </>
        )}
        {" "}
        <button
          type="button"
          onClick={handleSendPing}
          disabled={status !== "connected"}
        >
          Send Broadcast Ping
        </button>
      </p>
      {connectionError && <p role="alert">Connection failed: {connectionError}</p>}
      <NotificationList events={events} />
    </section>
  );
};

export default NotificationsPage;
