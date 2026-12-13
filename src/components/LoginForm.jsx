import { useState } from "react";

export default function LoginForm({ onSubmit }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!email.trim() || !password) return setError("Enter your email and password.");
    onSubmit(email.trim(), password);
  };

  return (
    <form className="lock" onSubmit={handleSubmit} noValidate>
      <h2>Unlock the diary</h2>
      <p className="mood">Only the author can write new entries.</p>
      <label htmlFor="em">Email</label>
      <input id="em" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
      <label htmlFor="pw">Password</label>
      <input id="pw" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <div className="err">{error}</div>
      <button className="btn fill" type="submit">Unlock</button>
    </form>
  );
}
