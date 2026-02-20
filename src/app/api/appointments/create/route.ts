import { NextRequest, NextResponse } from 'next/server';
import { createAppointment, createUser, getUserByEmail } from '@/lib/database/queries';
import bcrypt from 'bcryptjs';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { fullName, email, passportNumber, country, center, date, time } = body;

    if (!fullName || !email || !passportNumber || !country || !center || !date || !time) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Get or create user
    let user = await getUserByEmail(email);
    if (!user) {
      const passwordHash = await bcrypt.hash(passportNumber, 10);
      user = await createUser({
        email,
        passwordHash,
        passportNumber,
        fullName,
        country,
      });
    }

    // Create appointment
    const appointment = await createAppointment({
      userId: user.id,
      country,
      center,
      date,
      time,
    });

    return NextResponse.json({
      success: true,
      appointment: {
        referenceId: appointment.reference_id,
        country: appointment.country,
        center: appointment.center,
        date: appointment.appointment_date,
        time: appointment.appointment_time,
        fullName,
        email,
        passportNumber,
      },
    });
  } catch (error) {
    console.error('Appointment creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create appointment' },
      { status: 500 }
    );
  }
}
