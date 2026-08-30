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

export async function PUT(request, { params }) {
  const _id = toObjectId(params.id);
  if (!_id) return NextResponse.json({ error: 'Invalid id.' }, { status: 400 });

  try {
    const body = await request.json();
    const db = await getDb();

    const updatable = ['title', 'instructor', 'status', 'progress'];
    const set = {};
    for (const key of updatable) {
      if (body[key] !== undefined) {
        set[key] = key === 'progress' ? Number(body[key]) : body[key];
      }
    }

    await db.collection('courses').updateOne({ _id }, { $set: set });
    const course = await db.collection('courses').findOne({ _id });
    if (!course) return NextResponse.json({ error: 'Not found.' }, { status: 404 });
    return NextResponse.json({ course });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const _id = toObjectId(params.id);
  if (!_id) return NextResponse.json({ error: 'Invalid id.' }, { status: 400 });

  try {
    const db = await getDb();
    const result = await db.collection('courses').deleteOne({ _id });
    if (result.deletedCount === 0) {
      return NextResponse.json({ error: 'Not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
