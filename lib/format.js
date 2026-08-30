export function formatDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  const datePart = d.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
  const timePart = d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  return `${datePart}, ${timePart}`;
}

export function formatShortDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

export function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

// An enrollment is "complete" once it has at least one lesson and every
// lesson/quiz/assignment unit assigned to it has been finished.
export function enrollmentProgress(enrollment) {
  const totalUnits =
    (enrollment.lessonsTotal || 0) +
    (enrollment.quizzesTotal || 0) +
    (enrollment.assignmentsTotal || 0);
  const doneUnits =
    (enrollment.lessonsCompleted || 0) +
    (enrollment.quizzesCompleted || 0) +
    (enrollment.assignmentsCompleted || 0);
  if (totalUnits === 0) return 0;
  return Math.round((doneUnits / totalUnits) * 100);
}

export function isEnrollmentComplete(enrollment) {
  const totalUnits =
    (enrollment.lessonsTotal || 0) +
    (enrollment.quizzesTotal || 0) +
    (enrollment.assignmentsTotal || 0);
  return totalUnits > 0 && enrollmentProgress(enrollment) === 100;
}

export function studentStats(student) {
  const enrollments = student.enrollments || [];
  const reviews = student.reviews || [];
  const completed = enrollments.filter(isEnrollmentComplete).length;
  const inProgress = enrollments.length - completed;
  const totalLessons = enrollments.reduce((sum, e) => sum + (e.lessonsTotal || 0), 0);
  const quizzesTaken = enrollments.reduce((sum, e) => sum + (e.quizzesCompleted || 0), 0);
  const assignments = enrollments.reduce((sum, e) => sum + (e.assignmentsCompleted || 0), 0);

  return {
    enrolledCourses: enrollments.length,
    completedCourses: completed,
    inProgressCourses: inProgress,
    reviewsPlaced: reviews.length,
    totalLessons,
    quizzesTaken,
    assignments,
    questions: student.questionsAsked || 0,
  };
}
