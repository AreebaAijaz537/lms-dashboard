'use client';

import { useState } from 'react';
import Modal, { FormRow, FormActions, inputClass } from './Modal';

export default function StudentModal({ student, onClose, onSaved }) {
  const isEdit = Boolean(student);
  const [form, setForm] = useState({
    name: student?.name || '',
    email: student?.email || '',
    username: student?.username || '',
    gender: student?.gender || 'Male',
    age: student?.age || '',
    status: student?.status || 'Active',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const url = isEdit ? `/api/students/${student._id}` : '/api/students';
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      onSaved(data.student);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal title={isEdit ? 'Edit Student' : 'Add Student'} onClose={onClose}>
      {error && (
        <div className="mb-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-bad">{error}</div>
      )}
      <form onSubmit={handleSubmit}>
        <FormRow label="Full name">
          <input
            className={inputClass}
            required
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="Simon L."
          />
        </FormRow>
        <FormRow label="Email">
          <input
            className={inputClass}
            type="email"
            required
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder="simon@nyinstitute.com"
          />
        </FormRow>
        <FormRow label="Username">
          <input
            className={inputClass}
            value={form.username}
            onChange={(e) => update('username', e.target.value)}
            placeholder="simon"
          />
        </FormRow>
        <div className="grid grid-cols-2 gap-3">
          <FormRow label="Gender">
            <select
              className={inputClass}
              value={form.gender}
              onChange={(e) => update('gender', e.target.value)}
            >
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </FormRow>
          <FormRow label="Age">
            <input
              className={inputClass}
              type="number"
              min="0"
              value={form.age}
              onChange={(e) => update('age', e.target.value)}
            />
          </FormRow>
        </div>
        <FormRow label="Status">
          <select
            className={inputClass}
            value={form.status}
            onChange={(e) => update('status', e.target.value)}
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </FormRow>
        <FormActions onCancel={onClose} submitLabel={saving ? 'Saving…' : 'Save'} />
      </form>
    </Modal>
  );
}
