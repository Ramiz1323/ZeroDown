const NotificationList = ({ events }) => {
  if (events.length === 0) {
    return (
      <div className="stitch-card rounded-2xl p-6 text-xs text-slate-400">
        No notifications yet.
      </div>
    );
  }

  return (
    <div className="stitch-card rounded-2xl p-6">
      <h3 className="mb-3 text-sm font-semibold tracking-tight text-white">
        Recent Notifications
      </h3>
      <ul className="divide-y divide-white/[0.07]">
        {events.map((event, index) => (
          <li
            key={index}
            className="flex flex-wrap items-center gap-3 py-3 text-xs text-slate-300 first:pt-1 last:pb-0"
          >
            <code className="rounded border border-white/[0.08] bg-[#1c2230] px-2 py-0.5 font-mono text-[11px] text-slate-200">
              [{event.fromInstance}:{event.port}]
            </code>
            <span>{event.message}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotificationList;
