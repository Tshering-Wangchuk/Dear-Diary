import PhotoStrip from "./PhotoStrip.jsx";
import { hashtag } from "../utils.js";

export default function Entry({ entry: e, editable, onRead, onKeep, onToggleStatus, onAddPics, onRemovePic, onOpenPhoto }) {
  const excerpt = e.x.length > 110 ? e.x.slice(0, 110) + "…" : e.x;
  return (
    <article className="entry">
      <div className="stamp">
        <span>{e.w}</span>
        <span className="washi" style={{ background: e.w2 }} aria-hidden="true" />
        <span className="mood">{e.tm} · feeling {e.mo}</span>
        {editable && (
          <span className={`badge ${e.s}`}>{e.s === "private" ? "Private" : "Published"}</span>
        )}
      </div>
      <h2>{e.t}</h2>
      <p>{excerpt}</p>
      <PhotoStrip
        pics={e.pics}
        title={e.t}
        canRemove={editable}
        onOpen={(j) => onOpenPhoto(e.id, j)}
        onRemove={(j) => onRemovePic(e.id, j)}
      />
      <div className="foot">
        <button className="more" onClick={() => onRead(e.id)}>Read entry</button>
        <button className="keep" aria-pressed={e.k === 1} onClick={() => onKeep(e.id)}>
          {e.k ? "Kept ♥" : "Keep this ♡"}
        </button>
        <span>{hashtag(e.g)}</span>
        <span>{e.z}</span>
        {editable && (
          <>
            <button className="addpic" onClick={() => onAddPics(e.id)}>add pictures</button>
            <button className="pub" onClick={() => onToggleStatus(e.id)}>
              {e.s === "private" ? "Publish" : "Make private"}
            </button>
          </>
        )}
      </div>
    </article>
  );
}
