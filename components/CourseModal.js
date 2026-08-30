'use client';

import { useState } from 'react';
import Modal, { FormRow, FormActions, inputClass } from './Modal';

export default function CourseModal({ course, onClose, onSaved }) {
  const isEdit = Boolean(course);
  const [form, setForm] = useState({
    title: course?.title || '',
    instructor: course?.instructor || '',
    status: course?.status || 'Active',
    progress: course?.progress ?? 0,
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
      const url = isEdit ? `/api/courses/${course._id}` : '/api/courses';
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      onSaved(data.course);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal title={isEdit ? 'Edit Course' : 'Add Course'} onClose={onClose}>
      {error && (
        <div className="mb-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-bad">{error}</div>
      )}
      <form onSubmit={handleSubmit}>
        <FormRow label="Course title">
          <input
            className={inputClass}
            required
            value={form.title}
            onChange={(e) => update('title', e.target.value)}
            placeholder="Ultimate Photoshop Training: From Beginner"
          />
        </FormRow>
        <FormRow label="Instructor">
          <input
            className={inputClass}
            required
            value={form.instructor}
            onChange={(e) => update('instructor', e.target.value)}
            placeholder="Ahmed Khan"
          />
        </FormRow>
        <div className="grid grid-cols-2 gap-3">
          <FormRow label="Status">
            <select
              className={inputClass}
              value={form.status}
              onChange={(e) => update('status', e.target.value)}
            >
              <option>Active</option>
              <option>Draft</option>
              <option>Inactive</option>
            </select>
          </FormRow>
          <FormRow label="Overall progress (%)">
            <input
              className={inputClass}
              type="number"
              min="0"
              max="100"
              value={form.progress}
              onChange={(e) => update('progress', e.target.value)}
            />
          </FormRow>
        </div>
        <FormActions onCancel={onClose} submitLabel={saving ? 'Saving…' : 'Save'} />
      </form>
    </Modal>
  );
}
