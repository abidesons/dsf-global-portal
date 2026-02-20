import { NextRequest, NextResponse } from 'next/server';
import { createInterview, getUserByEmail, createUser } from '@/lib/database/queries';
import bcrypt from 'bcryptjs';

export async function POST(request: NextRequest) {
  try {
    const { email, type, scheduledFor, country } = await request.json();

    if (!email || !type || !scheduledFor) {
      return NextResponse.json(
        { error: 'Email, type, and scheduled time are required' },
        { status: 400 }
      );
    }

    // Get or create user
    let user = await getUserByEmail(email);
    if (!user) {
      const passwordHash = await bcrypt.hash(email, 10);
      user = await createUser({
        email,
        passwordHash,
        passportNumber: '',
        fullName: email.split('@')[0],
        country: country || 'Unknown',
      });
    }

    // Create interview
    const interview = await createInterview({
      userId: user.id,
      type,
      scheduledFor,
    });

    return NextResponse.json({
      success: true,
      interview: {
        interviewId: interview.interview_id,
        type: interview.type,
        scheduledFor: interview.scheduled_for,
        country: country || 'Unknown',
        status: interview.status,
      },
    });
  } catch (error) {
    console.error('Interview scheduling error:', error);
    return NextResponse.json(
      { error: 'Failed to schedule interview' },
      { status: 500 }
    );
  }
}
