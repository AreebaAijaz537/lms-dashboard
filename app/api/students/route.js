import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongodb';

export async function GET() {
  try {
    const db = await getDb();
    const students = await db
      .collection('students')
      .find({})
      .sort({ registeredAt: -1 })
      .toArray();
    return NextResponse.json({ students });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    if (!body.name || !body.email) {
      return NextResponse.json(
        { error: 'Name and email are required.' },
        { status: 400 }
      );
    }

    const db = await getDb();
    const doc = {
      name: body.name,
      email: body.email,
      username: body.username || body.email.split('@')[0],
      avatarUrl: body.avatarUrl || '',
      gender: body.gender || 'Other',
      age: Number(body.age) || null,
      status: body.status || 'Active',
      registeredAt: body.registeredAt || new Date().toISOString(),
      questionsAsked: Number(body.questionsAsked) || 0,
      enrollments: [],
      reviews: [],
    };

    const result = await db.collection('students').insertOne(doc);
    return NextResponse.json(
      { student: { _id: result.insertedId, ...doc } },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
