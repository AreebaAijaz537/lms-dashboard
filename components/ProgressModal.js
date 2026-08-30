'use client';

import { useState } from 'react';
import Modal, { FormRow, FormActions, inputClass } from './Modal';

export default function ProgressModal({ studentId, enrollment, onClose, onSaved }) {
  const [form, setForm] = useState({
    lessonsCompleted: enrollment.lessonsCompleted,
    lessonsTotal: enrollment.lessonsTotal,
    quizzesCompleted: enrollment.quizzesCompleted,
    quizzesTotal: enrollment.quizzesTotal,
    assignmentsCompleted: enrollment.assignmentsCompleted,
    assignmentsTotal: enrollment.assignmentsTotal,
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
      const res = await fetch(`/api/students/${studentId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'updateEnrollment',
          enrollmentId: enrollment._id,
          ...form,
        }),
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

  async function handleUnenroll() {
    setSaving(true);
    try {
      const res = await fetch(`/api/students/${studentId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'removeEnrollment', enrollmentId: enrollment._id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      onSaved(data.student);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <Modal title={`Update progress — ${enrollment.courseTitle}`} onClose={onClose} wide>
      {error && (
        <div className="mb-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-bad">{error}</div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-3">
          <FormRow label="Lessons completed">
            <input
              className={inputClass}
              type="number"
              min="0"
              value={form.lessonsCompleted}
              onChange={(e) => update('lessonsCompleted', e.target.value)}
            />
          </FormRow>
          <FormRow label="Lessons total">
            <input
              className={inputClass}
              type="number"
              min="0"
              value={form.lessonsTotal}
              onChange={(e) => update('lessonsTotal', e.target.value)}
            />
          </FormRow>
          <FormRow label="Quizzes completed">
            <input
              className={inputClass}
              type="number"
              min="0"
              value={form.quizzesCompleted}
              onChange={(e) => update('quizzesCompleted', e.target.value)}
            />
          </FormRow>
          <FormRow label="Quizzes total">
            <input
              className={inputClass}
              type="number"
              min="0"
              value={form.quizzesTotal}
              onChange={(e) => update('quizzesTotal', e.target.value)}
            />
          </FormRow>
          <FormRow label="Assignments completed">
            <input
              className={inputClass}
              type="number"
              min="0"
              value={form.assignmentsCompleted}
              onChange={(e) => update('assignmentsCompleted', e.target.value)}
            />
          </FormRow>
          <FormRow label="Assignments total">
            <input
              className={inputClass}
              type="number"
              min="0"
              value={form.assignmentsTotal}
              onChange={(e) => update('assignmentsTotal', e.target.value)}
            />
          </FormRow>
        </div>
        <div className="mt-5 flex items-center justify-between">
          <button
            type="button"
            onClick={handleUnenroll}
            className="text-sm font-medium text-bad transition hover:underline"
          >
            Remove enrollment
          </button>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2 text-sm font-medium text-muted transition hover:bg-surface"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition hover:bg-accentDark"
            >
              {saving ? 'Saving…' : 'Save'}
            </button>
          </div>
        </div>
      </form>
    </Modal>
  );
}
