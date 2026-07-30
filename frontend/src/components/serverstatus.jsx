function ServerStatus({ online, message }) {
  return (
    <div className={online ? "server-status online" : "server-status offline"}>
      <span className="status-dot" />
      {message}
    </div>
  );
}

export default ServerStatus;