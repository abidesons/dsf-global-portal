'use client';

import { useState } from 'react';
import { Calendar, Clock, MapPin, User, Mail, CreditCard, CheckCircle } from 'lucide-react';

interface AppointmentFormProps {
  country: string;
  centers: string[];
  availableTimes?: string[];
}

interface FormData {
  fullName: string;
  email: string;
  passportNumber: string;
  center: string;
  date: string;
  time: string;
  serviceType: string;
}

interface AppointmentResult {
  referenceId: string;
  country: string;
  center: string;
  date: string;
  time: string;
  fullName: string;
  email: string;
  passportNumber: string;
}

const DEFAULT_TIMES = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
];

export default function AppointmentForm({ country, centers, availableTimes = DEFAULT_TIMES }: AppointmentFormProps) {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    passportNumber: '',
    center: centers[0] || '',
    date: '',
    time: '',
    serviceType: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<AppointmentResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/appointments/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, country }),
      });

      const data = await res.json();

      if (res.ok) {
        setResult(data.appointment);
      } else {
        setError(data.error || 'Failed to book appointment');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = async () => {
    if (!result) return;

    try {
      const res = await fetch('/api/pdf/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          country,
          data: {
            name: result.fullName,
            passport: result.passportNumber,
            email: result.email,
            center: result.center,
            date: result.date,
            time: result.time,
            referenceId: result.referenceId,
          },
        }),
      });

      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `DSF_${country}_${result.passportNumber}.pdf`;
        a.click();
        window.URL.revokeObjectURL(url);
      }
    } catch {
      setError('Failed to download PDF');
    }
  };

  if (result) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 border-2 border-green-200">
        <div className="text-center mb-6">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-green-700">Appointment Confirmed!</h3>
          <p className="text-gray-600 mt-2">Your appointment has been successfully booked.</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 space-y-3 mb-6">
          <div className="flex justify-between">
            <span className="text-gray-600 font-medium">Reference ID:</span>
            <span className="font-bold text-[#003366]">{result.referenceId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 font-medium">Country:</span>
            <span className="font-semibold">{result.country}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 font-medium">Center:</span>
            <span className="font-semibold">{result.center}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 font-medium">Date:</span>
            <span className="font-semibold">{result.date}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 font-medium">Time:</span>
            <span className="font-semibold">{result.time}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 font-medium">Name:</span>
            <span className="font-semibold">{result.fullName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 font-medium">Passport:</span>
            <span className="font-semibold">{result.passportNumber}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleDownloadPDF}
            className="flex-1 py-3 bg-[#003366] text-white font-bold rounded-lg hover:bg-blue-800 transition-colors"
          >
            📄 Download Official PDF
          </button>
          <button
            onClick={() => setResult(null)}
            className="flex-1 py-3 border-2 border-[#003366] text-[#003366] font-bold rounded-lg hover:bg-blue-50 transition-colors"
          >
            Book Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h3 className="text-xl font-bold text-[#003366] mb-6 flex items-center space-x-2">
        <Calendar className="h-6 w-6" />
        <span>Book Appointment - {country}</span>
      </h3>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <User className="h-4 w-4 inline mr-1" />
            Full Name (as in passport)
          </label>
          <input
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter your full name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <Mail className="h-4 w-4 inline mr-1" />
            Email Address
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <CreditCard className="h-4 w-4 inline mr-1" />
            Passport Number
          </label>
          <input
            type="text"
            required
            value={formData.passportNumber}
            onChange={(e) => setFormData({ ...formData, passportNumber: e.target.value.toUpperCase() })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g. A1234567"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <MapPin className="h-4 w-4 inline mr-1" />
            Appointment Center
          </label>
          <select
            required
            value={formData.center}
            onChange={(e) => setFormData({ ...formData, center: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {centers.map((center) => (
              <option key={center} value={center}>{center}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <Calendar className="h-4 w-4 inline mr-1" />
              Date
            </label>
            <input
              type="date"
              required
              min={new Date().toISOString().split('T')[0]}
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <Clock className="h-4 w-4 inline mr-1" />
              Time
            </label>
            <select
              required
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select time</option>
              {availableTimes.map((time) => (
                <option key={time} value={time}>{time}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-[#003366] text-white font-bold rounded-lg hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Booking...' : 'Book Appointment'}
        </button>
      </form>
    </div>
  );
}
