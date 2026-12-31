const NotificationList = ({ events }) => {
  if (events.length === 0) {
    return <div>No notifications yet.</div>;
  }

  return (
    <div>
      <h3>Recent Notifications</h3>
      <ul>
        {events.map((event, index) => (
          <li key={index}>
            <code>
              [{event.fromInstance}:{event.port}]
            </code>
            {event.message}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotificationList;
