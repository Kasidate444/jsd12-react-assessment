import { useState } from "react";

export default function CreateUserForm({ onSave }) {
  const [form, setForm] = useState({ name: "", lastName: "", position: "" });

  function handleSave() {
    if (!form.name.trim() && !form.lastName.trim() && !form.position.trim()) return;
    onSave(form);
    setForm({ name: "", lastName: "", position: "" });
  }

  return (
    <div className="form-section">
      <div className="form-title">Create User Here</div>
      <div className="form-row">
        <input
          className="form-input"
          placeholder="Name"
          value={form.name}
          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
        />
        <input
          className="form-input"
          placeholder="Last Name"
          value={form.lastName}
          onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))}
        />
        <input
          className="form-input"
          placeholder="Position"
          value={form.position}
          onChange={e => setForm(f => ({ ...f, position: e.target.value }))}
        />
        <button className="save-btn" onClick={handleSave}>Save</button>
      </div>
    </div>
  );
}
