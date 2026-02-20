'use client';

import { useState } from 'react';
import { Video, MessageSquare, Mic, Calendar, CheckCircle } from 'lucide-react';

interface InterviewSectionProps {
  country: string;
}

interface InterviewBooking {
  interviewId: string;
  type: string;
  scheduledFor: string;
  country: string;
}

export default function InterviewSection({ country }: InterviewSectionProps) {
  const [selectedType, setSelectedType] = useState<'video' | 'text' | 'voice'>('video');
  const [email, setEmail] = useState('');
  const [scheduledFor, setScheduledFor] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [booking, setBooking] = useState<InterviewBooking | null>(null);

  const interviewTypes = [
    {
      id: 'video' as const,
      label: 'Video Interview',
      icon: Video,
      description: 'Face-to-face video call with an interviewer',
      color: 'bg-blue-50 border-blue-200 text-blue-700',
      activeColor: 'bg-blue-600 border-blue-600 text-white',
    },
    {
      id: 'voice' as const,
      label: 'Voice Interview',
      icon: Mic,
      description: 'Audio-only interview call',
      color: 'bg-green-50 border-green-200 text-green-700',
      activeColor: 'bg-green-600 border-green-600 text-white',
    },
    {
      id: 'text' as const,
      label: 'Text Interview',
      icon: MessageSquare,
      description: 'Written Q&A interview session',
      color: 'bg-purple-50 border-purple-200 text-purple-700',
      activeColor: 'bg-purple-600 border-purple-600 text-white',
    },
  ];

  const handleSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/interview/schedule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          type: selectedType,
          scheduledFor,
          country,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setBooking(data.interview);
      } else {
        setError(data.error || 'Failed to schedule interview');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (booking) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 border-2 border-green-200 mt-8">
        <div className="text-center mb-6">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-green-700">Interview Scheduled!</h3>
          <p className="text-gray-600 mt-2">Your interview has been successfully scheduled.</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600 font-medium">Interview ID:</span>
            <span className="font-bold text-[#003366] font-mono text-sm">{booking.interviewId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 font-medium">Type:</span>
            <span className="font-semibold capitalize">{booking.type} Interview</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 font-medium">Scheduled For:</span>
            <span className="font-semibold">{new Date(booking.scheduledFor).toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 font-medium">Country:</span>
            <span className="font-semibold">{booking.country}</span>
          </div>
        </div>

        <p className="text-sm text-gray-500 mt-4 text-center">
          You will receive a confirmation email with the interview link.
        </p>

        <button
          onClick={() => setBooking(null)}
          className="mt-4 w-full py-3 border-2 border-[#003366] text-[#003366] font-bold rounded-lg hover:bg-blue-50 transition-colors"
        >
          Schedule Another
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 mt-8">
      <h3 className="text-xl font-bold text-[#003366] mb-2 flex items-center space-x-2">
        <Video className="h-6 w-6" />
        <span>Schedule Online Interview - {country}</span>
      </h3>
      <p className="text-gray-600 text-sm mb-6">
        Schedule a virtual interview with our {country} processing team.
      </p>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Interview Type Selection */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        {interviewTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => setSelectedType(type.id)}
            className={`p-4 rounded-xl border-2 text-left transition-all ${
              selectedType === type.id ? type.activeColor : type.color
            }`}
          >
            <type.icon className="h-6 w-6 mb-2" />
            <div className="font-semibold text-sm">{type.label}</div>
            <div className={`text-xs mt-1 ${selectedType === type.id ? 'opacity-80' : 'opacity-70'}`}>
              {type.description}
            </div>
          </button>
        ))}
      </div>

      <form onSubmit={handleSchedule} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <Calendar className="h-4 w-4 inline mr-1" />
            Preferred Date & Time
          </label>
          <input
            type="datetime-local"
            required
            min={new Date().toISOString().slice(0, 16)}
            value={scheduledFor}
            onChange={(e) => setScheduledFor(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-[#003366] text-white font-bold rounded-lg hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Scheduling...' : `Schedule ${selectedType.charAt(0).toUpperCase() + selectedType.slice(1)} Interview`}
        </button>
      </form>
    </div>
  );
}
