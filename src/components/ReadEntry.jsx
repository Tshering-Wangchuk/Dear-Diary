import PhotoStrip from "./PhotoStrip.jsx";
import { hashtag } from "../utils.js";

export default function ReadEntry({ entry: e, canView, canEdit, onBack, onOpenPhoto, onRemovePic }) {
  return (
    <>
      <button className="btn" onClick={onBack}>← All entries</button>
      {e && canView ? (
        <>
          <article className="entry" style={{ marginTop: 20 }}>
            <div className="stamp">
              <span>{e.w}</span>
              <span className="washi" style={{ background: e.w2 }} aria-hidden="true" />
              <span className="mood">{e.tm} · feeling {e.mo}</span>
            </div>
            <h2>{e.t}</h2>
            <p>{e.x}</p>
            <PhotoStrip
              pics={e.pics}
              title={e.t}
              canRemove={canEdit}
              onOpen={(j) => onOpenPhoto(e.id, j)}
              onRemove={(j) => onRemovePic(e.id, j)}
            />
            <div className="foot"><span>{hashtag(e.g)}</span><span>{e.z}</span></div>
          </article>
          <div className="sign">— see you tomorrow</div>
        </>
      ) : (
        <p className="empty" style={{ marginTop: 20 }}>This entry isn’t available.</p>
      )}
    </>
  );
}
