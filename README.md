# LMS Reports Dashboard

A Next.js (App Router) admin dashboard for tracking students and courses, backed by MongoDB Atlas — styled after the "LMS Reports" student report screen.

## ⚠️ About the database credentials

This connection string was shared in plain text in a chat conversation. Chat logs aren't a secure place for secrets, so **please rotate the database user's password in Atlas** (Database Access → Edit user → Edit password) once you're done testing, and update `.env.local` with the new one.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Confirm `.env.local` has your connection string (already filled in for you):
   ```
   MONGODB_URI="mongodb://...your-atlas-uri.../lms?...&authSource=admin&appName=Cluster0"
   MONGODB_DB="lms"
   ```
   In Atlas, make sure your current IP address is allow-listed under **Network Access**, or the app won't be able to connect.
3. Seed sample data (matches the reference report — a student named Simon L. with four course enrollments and two reviews, plus a few other students and courses):
   ```bash
   npm run seed
   ```
4. Run the dev server:
   ```bash
   npm run dev
   ```
5. Open http://localhost:3000

## What's included

- **`/`** — Students dashboard: total/active/inactive stat cards, a students table with Add / Edit / Delete.
- **`/students/[id]`** — Full student report page: profile header, 8 stat cards (enrolled/completed/in-progress courses, reviews, lessons, quizzes, assignments, questions), a course table with per-course progress and an "Update" action to edit lesson/quiz/assignment counts, and a reviews list. Includes "Enroll in Course."
- **`/courses`** — Courses table with Add / Edit / Delete and an overall progress bar per course.
- **API routes** under `app/api/students` and `app/api/courses` — plain REST endpoints backed by the MongoDB driver (`lib/mongodb.js`), no ORM.

## Data model

**`students` collection**
```
{
  name, email, username, gender, age, status, registeredAt, questionsAsked,
  enrollments: [{ courseId, courseTitle, enrollDate,
                  lessonsCompleted, lessonsTotal,
                  quizzesCompleted, quizzesTotal,
                  assignmentsCompleted, assignmentsTotal }],
  reviews: [{ date, courseTitle, rating, feedback }]
}
```

**`courses` collection**
```
{ title, instructor, status, progress, createdAt }
```

Stat-card numbers (enrolled/completed/in-progress/total lessons/quizzes taken/assignments) are computed on the fly from the embedded `enrollments` array — see `lib/format.js`.

## Notes

- This was scaffolded by hand (no network access to run `npx create-next-app` or `npm install` in the build environment), so run `npm install` yourself before starting the dev server.
- Built with Next.js 14 App Router, plain fetch calls from client components (no external state library), and Tailwind CSS for styling — no other UI framework required.
