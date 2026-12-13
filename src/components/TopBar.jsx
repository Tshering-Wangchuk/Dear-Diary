export default function TopBar({ auth, asVisitor, onUnlock, onLock, onToggleVisitor, onWrite }) {
  const label = auth ? (asVisitor ? "Viewing as a visitor" : "Diary unlocked") : "Reading as a visitor";
  return (
    <div className="bar">
      <span className="t">{label}</span>
      <span>
        {auth ? (
          <>
            <button className="btn" onClick={onToggleVisitor}>{asVisitor ? "Back to editing" : "View as visitor"}</button>{" "}
            <button className="btn" onClick={onWrite}>New entry</button>{" "}
            <button className="btn fill" onClick={onLock}>Lock diary</button>
          </>
        ) : (
          <button className="btn fill" onClick={onUnlock}>Unlock diary</button>
        )}
      </span>
    </div>
  );
}
