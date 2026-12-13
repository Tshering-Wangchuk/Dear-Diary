export default function PhotoStrip({ pics, title, canRemove, onOpen, onRemove }) {
  if (!pics.length) return null;
  return (
    <div className="strip">
      {pics.map((src, j) => (
        <figure className="pol" key={j}>
          <button className="open" onClick={() => onOpen(j)} aria-label={`View photo ${j + 1}`}>
            <img src={src} alt={`Photo for ${title}`} />
          </button>
          {canRemove && (
            <button className="rm" onClick={() => onRemove(j)} aria-label="Remove picture">×</button>
          )}
        </figure>
      ))}
    </div>
  );
}
