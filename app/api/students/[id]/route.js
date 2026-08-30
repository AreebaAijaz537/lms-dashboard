import { NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import { getDb } from '@/lib/mongodb';

function toObjectId(id) {
  try {
    return new ObjectId(id);
  } catch {
    return null;
  }
}

export async function GET(request, { params }) {
  const _id = toObjectId(params.id);
  if (!_id) return NextResponse.json({ error: 'Invalid id.' }, { status: 400 });

  try {
    const db = await getDb();
    const student = await db.collection('students').findOne({ _id });
    if (!student) return NextResponse.json({ error: 'Not found.' }, { status: 404 });
    return NextResponse.json({ student });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  const _id = toObjectId(params.id);
  if (!_id) return NextResponse.json({ error: 'Invalid id.' }, { status: 400 });

  try {
    const body = await request.json();
    const db = await getDb();

    // Whole-document field updates (profile edits).
    const updatable = [
      'name',
      'email',
      'username',
      'avatarUrl',
      'gender',
      'age',
      'status',
      'registeredAt',
      'questionsAsked',
    ];
    const set = {};
    for (const key of updatable) {
      if (body[key] !== undefined) {
        set[key] = key === 'age' || key === 'questionsAsked' ? Number(body[key]) : body[key];
      }
    }

    // Enrollment actions, sent as { action: 'enroll' | 'updateEnrollment' | ... }
    if (body.action === 'enroll' && body.enrollment) {
      const enrollment = {
        _id: new ObjectId(),
        courseId: body.enrollment.courseId,
        courseTitle: body.enrollment.courseTitle,
        enrollDate: body.enrollment.enrollDate || new Date().toISOString(),
        lessonsCompleted: Number(body.enrollment.lessonsCompleted) || 0,
        lessonsTotal: Number(body.enrollment.lessonsTotal) || 0,
        quizzesCompleted: Number(body.enrollment.quizzesCompleted) || 0,
        quizzesTotal: Number(body.enrollment.quizzesTotal) || 0,
        assignmentsCompleted: Number(body.enrollment.assignmentsCompleted) || 0,
        assignmentsTotal: Number(body.enrollment.assignmentsTotal) || 0,
      };
      await db
        .collection('students')
        .updateOne({ _id }, { $push: { enrollments: enrollment } });
      const student = await db.collection('students').findOne({ _id });
      return NextResponse.json({ student });
    }

    if (body.action === 'updateEnrollment' && body.enrollmentId) {
      const fields = [
        'lessonsCompleted',
        'lessonsTotal',
        'quizzesCompleted',
        'quizzesTotal',
        'assignmentsCompleted',
        'assignmentsTotal',
      ];
      const enrollmentSet = {};
      for (const key of fields) {
        if (body[key] !== undefined) {
          enrollmentSet[`enrollments.$.${key}`] = Number(body[key]) || 0;
        }
      }
      await db
        .collection('students')
        .updateOne(
          { _id, 'enrollments._id': new ObjectId(body.enrollmentId) },
          { $set: enrollmentSet }
        );
      const student = await db.collection('students').findOne({ _id });
      return NextResponse.json({ student });
    }

    if (body.action === 'removeEnrollment' && body.enrollmentId) {
      await db
        .collection('students')
        .updateOne(
          { _id },
          { $pull: { enrollments: { _id: new ObjectId(body.enrollmentId) } } }
        );
      const student = await db.collection('students').findOne({ _id });
      return NextResponse.json({ student });
    }

    if (body.action === 'addReview' && body.review) {
      const review = {
        _id: new ObjectId(),
        date: body.review.date || new Date().toISOString(),
        courseTitle: body.review.courseTitle,
        rating: Number(body.review.rating) || 5,
        feedback: body.review.feedback || '',
      };
      await db.collection('students').updateOne({ _id }, { $push: { reviews: review } });
      const student = await db.collection('students').findOne({ _id });
      return NextResponse.json({ student });
    }

    if (Object.keys(set).length > 0) {
      await db.collection('students').updateOne({ _id }, { $set: set });
    }

    const student = await db.collection('students').findOne({ _id });
    if (!student) return NextResponse.json({ error: 'Not found.' }, { status: 404 });
    return NextResponse.json({ student });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const _id = toObjectId(params.id);
  if (!_id) return NextResponse.json({ error: 'Invalid id.' }, { status: 400 });

  try {
    const db = await getDb();
    const result = await db.collection('students').deleteOne({ _id });
    if (result.deletedCount === 0) {
      return NextResponse.json({ error: 'Not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
