'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Topbar from '@/components/Topbar';
import StatCard from '@/components/StatCard';
import EnrollModal from '@/components/EnrollModal';
import ProgressModal from '@/components/ProgressModal';
import { Stars, StatusBadge, ProgressBar } from '@/components/ui';
import { formatDate, formatShortDate, initials, enrollmentProgress, studentStats } from '@/lib/format';

export default function StudentDetailPage({ params }) {
  const { id } = params;
  const [student, setStudent] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showEnroll, setShowEnroll] = useState(false);
  const [editingEnrollment, setEditingEnrollment] = useState(null);

  async function load() {
    setLoading(true);
    setError('');
    try {
      const [studentRes, coursesRes] = await Promise.all([
        fetch(`/api/students/${id}`),
        fetch('/api/courses'),
      ]);
      const studentData = await studentRes.json();
      const coursesData = await coursesRes.json();
      if (!studentRes.ok) throw new Error(studentData.error || 'Failed to load student.');
      setStudent(studentData.student);
      setCourses(coursesData.courses || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading) {
    return (
      <>
        <Topbar crumb="Students" />
        <p className="py-10 text-center text-sm text-muted">Loading…</p>
      </>
    );
  }

  if (error || !student) {
    return (
      <>
        <Topbar crumb="Students" />
        <div className="rounded-xl bg-panel p-6 text-center shadow-card">
          <p className="mb-4 text-sm text-bad">{error || 'Student not found.'}</p>
          <Link href="/" className="font-medium text-accent hover:underline">
            Back to Students
          </Link>
        </div>
      </>
    );
  }

  const stats = studentStats(student);
  const alreadyEnrolledIds = new Set((student.enrollments || []).map((e) => e.courseId));
  const availableCourses = courses.filter((c) => !alreadyEnrolledIds.has(c._id));

  return (
    <>
      <Topbar crumb="Students" />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-panel p-6 shadow-card">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-lg font-semibold text-accent">
            {initials(student.name) || '?'}
          </div>
          <div>
            <h1 className="text-xl font-semibold text-ink">{student.name}</h1>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
              <span>
                Email: <span className="text-ink">{student.email}</span>
              </span>
              <span>
                Username: <span className="text-ink">{student.username}</span>
              </span>
              <span>
                Registered at: <span className="text-ink">{formatShortDate(student.registeredAt)}</span>
              </span>
              <StatusBadge status={student.status} />
            </div>
          </div>
        </div>
        <Link
          href="/"
          className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition hover:bg-accentDark"
        >
          Back to Students
        </Link>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard icon="🎓" value={stats.enrolledCourses} label="Enrolled Courses" />
        <StatCard icon="🏆" value={stats.completedCourses} label="Completed Courses" tone="good" />
        <StatCard icon="🚩" value={stats.inProgressCourses} label="In Progress Courses" tone="warn" />
        <StatCard icon="⭐" value={stats.reviewsPlaced} label="Reviews Placed" />
        <StatCard icon="📘" value={stats.totalLessons} label="Total Lessons" />
        <StatCard icon="❓" value={stats.quizzesTaken} label="Quizzes Taken" />
        <StatCard icon="📝" value={stats.assignments} label="Assignments" />
        <StatCard icon="💬" value={stats.questions} label="Questions" />
      </div>

      <div className="mb-6 rounded-xl bg-panel p-6 shadow-card">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink">Course</h2>
          <button
            onClick={() => setShowEnroll(true)}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition hover:bg-accentDark"
          >
            + Enroll in Course
          </button>
        </div>

        {(student.enrollments || []).length === 0 ? (
          <p className="py-8 text-center text-sm text-muted">Not enrolled in any course yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted">
                  <th className="py-2 pr-4 font-medium">Course</th>
                  <th className="py-2 pr-4 font-medium">Enroll Date</th>
                  <th className="py-2 pr-4 font-medium">Lesson</th>
                  <th className="py-2 pr-4 font-medium">Quiz</th>
                  <th className="py-2 pr-4 font-medium">Assignment</th>
                  <th className="py-2 pr-4 font-medium">Progress</th>
                  <th className="py-2 pr-4 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {student.enrollments.map((e) => (
                  <tr key={e._id} className="border-b border-border last:border-0">
                    <td className="py-3 pr-4 font-medium text-ink">{e.courseTitle}</td>
                    <td className="py-3 pr-4 text-ink">{formatDate(e.enrollDate)}</td>
                    <td className="py-3 pr-4 text-ink">
                      {e.lessonsCompleted}/{e.lessonsTotal}
                    </td>
                    <td className="py-3 pr-4 text-ink">
                      {e.quizzesCompleted}/{e.quizzesTotal}
                    </td>
                    <td className="py-3 pr-4 text-ink">
                      {e.assignmentsCompleted}/{e.assignmentsTotal}
                    </td>
                    <td className="py-3 pr-4">
                      <ProgressBar value={enrollmentProgress(e)} />
                    </td>
                    <td className="py-3 pr-4">
                      <button
                        onClick={() => setEditingEnrollment(e)}
                        className="font-medium text-accent hover:underline"
                      >
                        Update
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="rounded-xl bg-panel p-6 shadow-card">
        <h2 className="mb-4 text-lg font-semibold text-ink">Reviews</h2>
        {(student.reviews || []).length === 0 ? (
          <p className="py-8 text-center text-sm text-muted">No reviews placed yet.</p>
        ) : (
          <div className="divide-y divide-border">
            {student.reviews.map((r) => (
              <div key={r._id} className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-[140px_220px_1fr]">
                <div className="text-xs text-muted">{formatDate(r.date)}</div>
                <div className="text-sm font-medium text-ink">{r.courseTitle}</div>
                <div>
                  <Stars value={r.rating} />
                  <p className="mt-1 text-sm text-muted">{r.feedback}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showEnroll && (
        <EnrollModal
          studentId={student._id}
          courses={availableCourses}
          onClose={() => setShowEnroll(false)}
          onSaved={(updated) => {
            setStudent(updated);
            setShowEnroll(false);
          }}
        />
      )}

      {editingEnrollment && (
        <ProgressModal
          studentId={student._id}
          enrollment={editingEnrollment}
          onClose={() => setEditingEnrollment(null)}
          onSaved={(updated) => {
            setStudent(updated);
            setEditingEnrollment(null);
          }}
        />
      )}
    </>
  );
}
