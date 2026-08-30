'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Topbar from '@/components/Topbar';
import StatCard from '@/components/StatCard';
import StudentModal from '@/components/StudentModal';
import { StatusBadge, ConfirmDialog } from '@/components/ui';
import { formatShortDate } from '@/lib/format';

export default function DashboardPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalStudent, setModalStudent] = useState(null); // null = closed, {} = add, obj = edit
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  async function load() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/students');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load students.');
      setStudents(data.students);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function handleSaved(student) {
    setStudents((prev) => {
      const exists = prev.some((s) => s._id === student._id);
      return exists
        ? prev.map((s) => (s._id === student._id ? student : s))
        : [student, ...prev];
    });
    setModalStudent(null);
  }

  async function handleDelete() {
    setDeleting(true);
    try {
      const res = await fetch(`/api/students/${deleteTarget._id}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to delete.');
      }
      setStudents((prev) => prev.filter((s) => s._id !== deleteTarget._id));
      setDeleteTarget(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setDeleting(false);
    }
  }

  const total = students.length;
  const active = students.filter((s) => s.status === 'Active').length;
  const inactive = total - active;

  return (
    <>
      <Topbar crumb="Students" />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard icon="🎓" value={total} label="Total Students" tone="accent" />
        <StatCard icon="✅" value={active} label="Active Students" tone="good" />
        <StatCard icon="⛔" value={inactive} label="Inactive Students" tone="bad" />
      </div>

      <div className="rounded-xl bg-panel p-6 shadow-card">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink">Students</h2>
          <button
            onClick={() => setModalStudent({})}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition hover:bg-accentDark"
          >
            + Add Student
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-bad">{error}</div>
        )}

        {loading ? (
          <p className="py-10 text-center text-sm text-muted">Loading students…</p>
        ) : students.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted">
            No students yet. Add your first student to get started.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted">
                  <th className="py-2 pr-4 font-medium">Name</th>
                  <th className="py-2 pr-4 font-medium">Gender</th>
                  <th className="py-2 pr-4 font-medium">Age</th>
                  <th className="py-2 pr-4 font-medium">Registered</th>
                  <th className="py-2 pr-4 font-medium">Status</th>
                  <th className="py-2 pr-4 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s._id} className="border-b border-border last:border-0">
                    <td className="py-3 pr-4">
                      <Link href={`/students/${s._id}`} className="font-medium text-ink hover:text-accent">
                        {s.name}
                      </Link>
                      <div className="text-xs text-muted">{s.email}</div>
                    </td>
                    <td className="py-3 pr-4 text-ink">{s.gender}</td>
                    <td className="py-3 pr-4 text-ink">{s.age ?? '—'}</td>
                    <td className="py-3 pr-4 text-ink">{formatShortDate(s.registeredAt)}</td>
                    <td className="py-3 pr-4">
                      <StatusBadge status={s.status} />
                    </td>
                    <td className="py-3 pr-4">
                      <div className="flex gap-3">
                        <button
                          onClick={() => setModalStudent(s)}
                          className="font-medium text-accent hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setDeleteTarget(s)}
                          className="font-medium text-bad hover:underline"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalStudent !== null && (
        <StudentModal
          student={modalStudent._id ? modalStudent : null}
          onClose={() => setModalStudent(null)}
          onSaved={handleSaved}
        />
      )}

      {deleteTarget && (
        <ConfirmDialog
          title="Delete student"
          body={`Remove ${deleteTarget.name} and all of their enrollment data? This can't be undone.`}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={handleDelete}
          confirming={deleting}
        />
      )}
    </>
  );
}
