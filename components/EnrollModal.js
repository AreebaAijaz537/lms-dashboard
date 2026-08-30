'use client';

import { useState } from 'react';
import Modal, { FormRow, FormActions, inputClass } from './Modal';

export default function EnrollModal({ studentId, courses, onClose, onSaved }) {
  const [form, setForm] = useState({
    courseId: courses[0]?._id || '',
    lessonsTotal: courses[0]?.lessonsTotal || 0,
    quizzesTotal: 0,
    assignmentsTotal: 0,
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
      const course = courses.find((c) => c._id === form.courseId);
      if (!course) throw new Error('Pick a course.');

      const res = await fetch(`/api/students/${studentId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'enroll',
          enrollment: {
            courseId: course._id,
            courseTitle: course.title,
            lessonsTotal: form.lessonsTotal,
            quizzesTotal: form.quizzesTotal,
            assignmentsTotal: form.assignmentsTotal,
          },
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

  if (courses.length === 0) {
    return (
      <Modal title="Enroll in a course" onClose={onClose}>
        <p className="text-sm text-muted">
          No courses exist yet. Add a course from the Courses page first.
        </p>
        <FormActions onCancel={onClose} submitLabel="Ok" />
      </Modal>
    );
  }

  return (
    <Modal title="Enroll in a course" onClose={onClose}>
      {error && (
        <div className="mb-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-bad">{error}</div>
      )}
      <form onSubmit={handleSubmit}>
        <FormRow label="Course">
          <select
            className={inputClass}
            value={form.courseId}
            onChange={(e) => update('courseId', e.target.value)}
          >
            {courses.map((c) => (
              <option key={c._id} value={c._id}>
                {c.title}
              </option>
            ))}
          </select>
        </FormRow>
        <div className="grid grid-cols-3 gap-3">
          <FormRow label="Lessons">
            <input
              className={inputClass}
              type="number"
              min="0"
              value={form.lessonsTotal}
              onChange={(e) => update('lessonsTotal', e.target.value)}
            />
          </FormRow>
          <FormRow label="Quizzes">
            <input
              className={inputClass}
              type="number"
              min="0"
              value={form.quizzesTotal}
              onChange={(e) => update('quizzesTotal', e.target.value)}
            />
          </FormRow>
          <FormRow label="Assignments">
            <input
              className={inputClass}
              type="number"
              min="0"
              value={form.assignmentsTotal}
              onChange={(e) => update('assignmentsTotal', e.target.value)}
            />
          </FormRow>
        </div>
        <FormActions onCancel={onClose} submitLabel={saving ? 'Enrolling…' : 'Enroll'} />
      </form>
    </Modal>
  );
}
