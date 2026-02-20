import { NextRequest, NextResponse } from 'next/server';
import { getAllAppointments, getAppointmentsByCountry } from '@/lib/database/queries';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const country = searchParams.get('country');

    const appointments = country
      ? await getAppointmentsByCountry(country)
      : await getAllAppointments();

    return NextResponse.json({ appointments });
  } catch (error) {
    console.error('Appointments fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch appointments' },
      { status: 500 }
    );
  }
}
