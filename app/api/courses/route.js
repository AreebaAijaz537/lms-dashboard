import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongodb';

export async function GET() {
  try {
    const db = await getDb();
    const courses = await db.collection('courses').find({}).sort({ title: 1 }).toArray();
    return NextResponse.json({ courses });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    if (!body.title || !body.instructor) {
      return NextResponse.json(
        { error: 'Title and instructor are required.' },
        { status: 400 }
      );
    }

    const db = await getDb();
    const doc = {
      title: body.title,
      instructor: body.instructor,
      status: body.status || 'Active',
      progress: Number(body.progress) || 0,
      createdAt: new Date().toISOString(),
    };

    const result = await db.collection('courses').insertOne(doc);
    return NextResponse.json(
      { course: { _id: result.insertedId, ...doc } },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
