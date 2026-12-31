import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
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
import {
  MagneticButton,
  SkeletonHandoff,
} from "../../../shared/ui/LiquidPrimitives";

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
    <section className="space-y-6">
      <div className="stitch-card rounded-2xl p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium tracking-widest text-slate-400 uppercase">
              WEBSOCKET STREAM
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
              Real-Time Socket.IO Notifications
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 font-medium text-emerald-400">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  status === "connected"
                    ? "bg-emerald-400"
                    : status === "connecting"
                      ? "animate-pulse bg-amber-400"
                      : "bg-slate-400"
                }`}
              />
              <span>{status}</span>
            </span>

            {status === "connected" && (
              <span className="rounded-full border border-white/[0.08] bg-[#1c2230] px-3 py-1 font-mono text-slate-300">
                Instance: <strong className="text-white">{connectedTo}</strong>
              </span>
            )}
          </div>
        </div>

        <div className="mt-4">
          <MagneticButton
            type="button"
            onClick={handleSendPing}
            disabled={status !== "connected"}
            className="rounded-md bg-white px-4 py-2 text-xs font-semibold text-[#0d1016] hover:bg-slate-200 disabled:opacity-40"
          >
            Send Broadcast Ping
          </MagneticButton>
        </div>

        {connectionError && (
          <p
            role="alert"
            className="mt-4 rounded-md border border-rose-500/30 bg-rose-500/15 px-4 py-2.5 text-xs font-medium text-rose-300"
          >
            Connection failed: {connectionError}
          </p>
        )}
      </div>

      <SkeletonHandoff
        loading={status === "connecting"}
        skeleton={
          <div className="stitch-card space-y-3 rounded-2xl p-6">
            <Skeleton height={16} width={160} />
            <Skeleton height={40} />
            <Skeleton height={40} />
          </div>
        }
      >
        <NotificationList events={events} />
      </SkeletonHandoff>
    </section>
  );
};

export default NotificationsPage;
