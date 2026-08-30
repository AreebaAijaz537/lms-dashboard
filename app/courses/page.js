'use client';

import { useEffect, useState } from 'react';
import Topbar from '@/components/Topbar';
import CourseModal from '@/components/CourseModal';
import { StatusBadge, ProgressBar, ConfirmDialog } from '@/components/ui';

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalCourse, setModalCourse] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  async function load() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/courses');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load courses.');
      setCourses(data.courses);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function handleSaved(course) {
    setCourses((prev) => {
      const exists = prev.some((c) => c._id === course._id);
      return exists
        ? prev.map((c) => (c._id === course._id ? course : c))
        : [course, ...prev];
    });
    setModalCourse(null);
  }

  async function handleDelete() {
    setDeleting(true);
    try {
      const res = await fetch(`/api/courses/${deleteTarget._id}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to delete.');
      }
      setCourses((prev) => prev.filter((c) => c._id !== deleteTarget._id));
      setDeleteTarget(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <Topbar crumb="Courses" />

      <div className="rounded-xl bg-panel p-6 shadow-card">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink">Courses</h2>
          <button
            onClick={() => setModalCourse({})}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition hover:bg-accentDark"
          >
            + Add Course
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-bad">{error}</div>
        )}

        {loading ? (
          <p className="py-10 text-center text-sm text-muted">Loading courses…</p>
        ) : courses.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted">
            No courses yet. Add your first course to get started.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted">
                  <th className="py-2 pr-4 font-medium">Course</th>
                  <th className="py-2 pr-4 font-medium">Instructor</th>
                  <th className="py-2 pr-4 font-medium">Status</th>
                  <th className="py-2 pr-4 font-medium">Progress</th>
                  <th className="py-2 pr-4 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((c) => (
                  <tr key={c._id} className="border-b border-border last:border-0">
                    <td className="py-3 pr-4 font-medium text-ink">{c.title}</td>
                    <td className="py-3 pr-4 text-ink">{c.instructor}</td>
                    <td className="py-3 pr-4">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="py-3 pr-4">
                      <ProgressBar value={c.progress || 0} />
                    </td>
                    <td className="py-3 pr-4">
                      <div className="flex gap-3">
                        <button
                          onClick={() => setModalCourse(c)}
                          className="font-medium text-accent hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setDeleteTarget(c)}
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

      {modalCourse !== null && (
        <CourseModal
          course={modalCourse._id ? modalCourse : null}
          onClose={() => setModalCourse(null)}
          onSaved={handleSaved}
        />
      )}

      {deleteTarget && (
        <ConfirmDialog
          title="Delete course"
          body={`Remove "${deleteTarget.title}"? Students already enrolled will keep their history, but new enrollment won't be possible.`}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={handleDelete}
          confirming={deleting}
        />
      )}
    </>
  );
}
