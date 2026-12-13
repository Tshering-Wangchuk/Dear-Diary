export default function Tabs({ tabs, active, onSelect }) {
  return (
    <nav className="tabs" aria-label="Filter by topic">
      {tabs.map(([name, color]) => (
        <button
          key={name}
          className="tab"
          style={{ "--c": color }}
          aria-pressed={name === active}
          onClick={() => onSelect(name)}
        >
          {name}
        </button>
      ))}
    </nav>
  );
}
