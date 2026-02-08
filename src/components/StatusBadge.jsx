function StatusBadge() {
  const isOnline = false //switch to true to see if its online

  return (
    <div>
      <h3 style={{ color: isOnline ? "green" : "red" }}>
        {isOnline ? "🟢 On" : "🔴 Off"}
      </h3>
      <p>
        User is currently {isOnline ? "Online" : "Offline"}
      </p>
    </div>
  )
}

export default StatusBadge