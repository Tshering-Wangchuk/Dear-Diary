import { useRef, useState, useCallback } from "react";
import { INITIAL_ENTRIES, TABS } from "./data.js";
import { shrinkImage, todayStamp } from "./utils.js";
import Tabs from "./components/Tabs.jsx";
import TopBar from "./components/TopBar.jsx";
import Entry from "./components/Entry.jsx";
import ReadEntry from "./components/ReadEntry.jsx";
import LoginForm from "./components/LoginForm.jsx";
import NewEntryForm from "./components/NewEntryForm.jsx";
import Lightbox from "./components/Lightbox.jsx";

export default function App() {
  const [entries, setEntries] = useState(INITIAL_ENTRIES);
  const [filter, setFilter] = useState("All");
  const [auth, setAuth] = useState(false);
  const [asVisitor, setAsVisitor] = useState(false);
  const [view, setView] = useState("home"); // home | login | new | read
  const [readId, setReadId] = useState(null);
  const [lightbox, setLightbox] = useState(null); // { id, j }
  const [toast, setToast] = useState("");
  const fileInput = useRef(null);
  const pickTarget = useRef(null);
  const toastTimer = useRef(null);

  const canEdit = auth && !asVisitor;

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 1600);
  };
  const patch = (id, fn) => setEntries((es) => es.map((e) => (e.id === id ? fn(e) : e)));
  const goHome = () => setView("home");

  const handleKeep = (id) => patch(id, (e) => ({ ...e, k: e.k ? 0 : 1 }));
  const handleToggleStatus = (id) => {
    const cur = entries.find((e) => e.id === id);
    const next = cur.s === "private" ? "published" : "private";
    patch(id, (e) => ({ ...e, s: next }));
    showToast(next === "published" ? "Published. Everyone can read it" : "Made private");
  };
  const handleRemovePic = (id, j) => patch(id, (e) => ({ ...e, pics: e.pics.filter((_, i) => i !== j) }));

  const handleAddPics = (id) => {
    pickTarget.current = id;
    fileInput.current.click();
  };
  const handleFiles = async (ev) => {
    const files = Array.from(ev.target.files).filter((f) => f.type.startsWith("image/")).slice(0, 4);
    ev.target.value = "";
    if (!files.length) return showToast("Choose an image file");
    const id = pickTarget.current;
    for (const file of files) {
      try {
        const data = await shrinkImage(file);
        patch(id, (e) => ({ ...e, pics: [...e.pics, data] }));
      } catch {
        showToast("Couldn’t read that picture");
      }
    }
  };

  const handleSave = ({ title, topic, mood, body, publish }) => {
    const { w, tm } = todayStamp();
    setEntries((es) => [
      { id: Date.now(), w, tm, mo: mood, t: title, x: body, g: topic, w2: "#f4c95d", k: 0, z: "just now", s: publish ? "published" : "private", pics: [] },
      ...es,
    ]);
    setFilter("All");
    goHome();
    showToast(publish ? "Entry published" : "Entry saved as private");
  };

  const openPhoto = (id, j) => setLightbox({ id, j });
  const closePhoto = useCallback(() => setLightbox(null), []);
  const navPhoto = useCallback((d) => {
    setLightbox((lb) => {
      if (!lb) return lb;
      const n = entries.find((e) => e.id === lb.id)?.pics.length || 1;
      return { ...lb, j: (lb.j + d + n) % n };
    });
  }, [entries]);

  const visible = entries.filter(
    (e) => (filter === "All" || e.g === filter) && (canEdit || e.s === "published")
  );
  const reading = entries.find((e) => e.id === readId);
  const lbPics = lightbox && entries.find((e) => e.id === lightbox.id)?.pics;

  let body;
  if (view === "login") {
    body = <LoginForm onSubmit={() => { setAuth(true); goHome(); showToast("Diary unlocked"); }} />;
  } else if (view === "new" && auth) {
    body = <NewEntryForm onSave={handleSave} onCancel={goHome} />;
  } else if (view === "read") {
    body = (
      <ReadEntry
        entry={reading}
        canView={reading && (reading.s === "published" || canEdit)}
        canEdit={canEdit}
        onBack={goHome}
        onOpenPhoto={openPhoto}
        onRemovePic={handleRemovePic}
      />
    );
  } else {
    body = (
      <>
        <h1>Dear diary,</h1>
        <p className="sub">
          little notes on building things, written at the end of the day.
          {!auth && " Anyone can read the published entries here, no sign in needed."}
        </p>
        {visible.map((e) => (
          <Entry
            key={e.id}
            entry={e}
            editable={canEdit}
            onRead={(id) => { setReadId(id); setView("read"); window.scrollTo(0, 0); }}
            onKeep={handleKeep}
            onToggleStatus={handleToggleStatus}
            onAddPics={handleAddPics}
            onRemovePic={handleRemovePic}
            onOpenPhoto={openPhoto}
          />
        ))}
        {!visible.length && <p className="empty">Nothing written under this tab yet.</p>}
        <div className="sign">— see you tomorrow</div>
      </>
    );
  }

  return (
    <>
      <Tabs tabs={TABS} active={filter} onSelect={(name) => { setFilter(name); goHome(); }} />
      <main className="book">
        <TopBar
          auth={auth}
          asVisitor={asVisitor}
          onUnlock={() => setView("login")}
          onLock={() => { setAuth(false); setAsVisitor(false); showToast("Diary locked"); }}
          onToggleVisitor={() => setAsVisitor((v) => !v)}
          onWrite={() => { setView("new"); window.scrollTo(0, 0); }}
        />
        {body}
      </main>
      <input ref={fileInput} type="file" accept="image/*" multiple hidden onChange={handleFiles} />
      {lightbox && lbPics?.length > 0 && (
        <Lightbox pics={lbPics} index={lightbox.j} onNav={navPhoto} onClose={closePhoto} />
      )}
      <div className={`toast${toast ? " on" : ""}`} role="status">{toast}</div>
    </>
  );
}
