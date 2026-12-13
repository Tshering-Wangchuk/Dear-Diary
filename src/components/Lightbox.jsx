import { useEffect } from "react";

export default function Lightbox({ pics, index, onNav, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onNav, onClose]);

  return (
    <div
      className="lb"
      role="dialog"
      aria-label="Photo viewer"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <img src={pics[index]} alt={`Photo ${index + 1} of ${pics.length}`} />
      <div className="lbbar">
        {pics.length > 1 && (
          <>
            <button onClick={() => onNav(-1)} aria-label="Previous photo">←</button>
            <span>{index + 1} / {pics.length}</span>
            <button onClick={() => onNav(1)} aria-label="Next photo">→</button>
          </>
        )}
        <button onClick={onClose} aria-label="Close viewer">Close</button>
      </div>
    </div>
  );
}
