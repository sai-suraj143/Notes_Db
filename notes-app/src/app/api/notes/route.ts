import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Note from '@/models/Note';

export async function GET() {
  try {
    await connectDB();
    const notes = await Note.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(notes);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    console.log('Creating note with body:', body);
    const { title, content } = body;
    const note = await Note.create({ title, content });
    console.log('Note created successfully:', note);
    return NextResponse.json(note, { status: 201 });
  } catch (error) {
    console.error('Error creating note:', error);
    return NextResponse.json({ error: 'Failed to create' }, { status: 500 });
  }
}
