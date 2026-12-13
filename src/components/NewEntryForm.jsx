import { useState } from "react";
import { TOPICS } from "../data.js";

export default function NewEntryForm({ onSave, onCancel }) {
  const [title, setTitle] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [mood, setMood] = useState("");
  const [body, setBody] = useState("");
  const [publish, setPublish] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!title.trim() || !body.trim()) return setError("Add a title and write something first.");
    onSave({ title: title.trim(), topic, mood: mood.trim() || "quiet", body: body.trim(), publish });
  };

  return (
    <form className="lock nf" onSubmit={handleSubmit} noValidate>
      <h2>New entry</h2>
      <label htmlFor="nt">Title</label>
      <input id="nt" value={title} onChange={(e) => setTitle(e.target.value)} />
      <label htmlFor="ng">Topic</label>
      <select id="ng" value={topic} onChange={(e) => setTopic(e.target.value)}>
        {TOPICS.map((t) => <option key={t}>{t}</option>)}
      </select>
      <label htmlFor="nm">Feeling</label>
      <input id="nm" placeholder="calm" value={mood} onChange={(e) => setMood(e.target.value)} />
      <label htmlFor="nb">Today I…</label>
      <textarea id="nb" rows="6" value={body} onChange={(e) => setBody(e.target.value)} />
      <label className="chk">
        <input type="checkbox" checked={publish} onChange={(e) => setPublish(e.target.checked)} />
        Publish now. Leave it unchecked to keep the entry private.
      </label>
      <div className="err">{error}</div>
      <button className="btn fill" type="submit">Save entry</button>{" "}
      <button className="btn" type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}
