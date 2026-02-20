'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  Users, Calendar, Video, Globe, LogOut, BarChart3,
  RefreshCw, FileText, Shield
} from 'lucide-react';

interface Stats {
  totalUsers: number;
  totalAppointments: number;
  totalInterviews: number;
  appointmentsByCountry: { country: string; count: number }[];
}

interface User {
  id: number;
  email: string;
  full_name: string;
  country: string;
  passport_number: string;
  created_at: string;
}

interface Appointment {
  id: number;
  reference_id: string;
  country: string;
  center: string;
  appointment_date: string;
  appointment_time: string;
  status: string;
  email: string;
  full_name: string;
}

type TabType = 'overview' | 'users' | 'appointments' | 'interviews';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [stats, setStats] = useState<Stats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchStats = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  }, []);

  const fetchUsers = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/users');
      if (res.ok) {
        const data = await res.json();
        setUsers(data.users || []);
      }
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  }, []);

  const fetchAppointments = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/appointments');
      if (res.ok) {
        const data = await res.json();
        setAppointments(data.appointments || []);
      }
    } catch (error) {
      console.error('Failed to fetch appointments:', error);
    }
  }, []);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchStats(), fetchUsers(), fetchAppointments()]);
      setLoading(false);
    };
    loadData();
  }, [fetchStats, fetchUsers, fetchAppointments]);

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  const tabs = [
    { id: 'overview' as TabType, label: 'Overview', icon: BarChart3 },
    { id: 'users' as TabType, label: 'Users', icon: Users },
    { id: 'appointments' as TabType, label: 'Appointments', icon: Calendar },
    { id: 'interviews' as TabType, label: 'Interviews', icon: Video },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-[#003366] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Shield className="h-8 w-8 text-yellow-400" />
            <div>
              <h1 className="text-xl font-bold">DSF Global Admin</h1>
              <p className="text-xs text-blue-200">Administrator Dashboard</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => { fetchStats(); fetchUsers(); fetchAppointments(); }}
              className="p-2 hover:bg-blue-700 rounded-lg transition-colors"
              title="Refresh"
            >
              <RefreshCw className="h-5 w-5" />
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
            >
              <LogOut className="h-4 w-4" />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Tabs */}
        <div className="flex space-x-1 bg-white rounded-xl shadow-sm p-1 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 py-2.5 px-4 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#003366] text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <RefreshCw className="h-8 w-8 text-[#003366] animate-spin mx-auto mb-3" />
              <p className="text-gray-600">Loading dashboard data...</p>
            </div>
          </div>
        ) : (
          <>
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Total Users', value: stats?.totalUsers ?? 0, icon: Users, color: 'bg-blue-500' },
                    { label: 'Appointments', value: stats?.totalAppointments ?? 0, icon: Calendar, color: 'bg-green-500' },
                    { label: 'Interviews', value: stats?.totalInterviews ?? 0, icon: Video, color: 'bg-purple-500' },
                    { label: 'Countries', value: 6, icon: Globe, color: 'bg-orange-500' },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white rounded-xl shadow-sm p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">{stat.label}</p>
                          <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                        </div>
                        <div className={`${stat.color} p-3 rounded-full`}>
                          <stat.icon className="h-6 w-6 text-white" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Appointments by Country */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="text-lg font-bold text-[#003366] mb-4 flex items-center space-x-2">
                    <Globe className="h-5 w-5" />
                    <span>Appointments by Country</span>
                  </h3>
                  {stats?.appointmentsByCountry && stats.appointmentsByCountry.length > 0 ? (
                    <div className="space-y-3">
                      {stats.appointmentsByCountry.map((item) => (
                        <div key={item.country} className="flex items-center space-x-3">
                          <span className="w-24 text-sm font-medium text-gray-700">{item.country}</span>
                          <div className="flex-1 bg-gray-200 rounded-full h-3">
                            <div
                              className="bg-[#003366] h-3 rounded-full"
                              style={{
                                width: `${Math.min(100, (item.count / (stats.totalAppointments || 1)) * 100)}%`
                              }}
                            />
                          </div>
                          <span className="text-sm font-bold text-gray-900 w-8 text-right">{item.count}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">No appointment data available yet.</p>
                  )}
                </div>

                {/* Recent Appointments */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="text-lg font-bold text-[#003366] mb-4 flex items-center space-x-2">
                    <FileText className="h-5 w-5" />
                    <span>Recent Appointments</span>
                  </h3>
                  {appointments.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-left py-2 px-3 text-gray-600 font-medium">Reference</th>
                            <th className="text-left py-2 px-3 text-gray-600 font-medium">Name</th>
                            <th className="text-left py-2 px-3 text-gray-600 font-medium">Country</th>
                            <th className="text-left py-2 px-3 text-gray-600 font-medium">Date</th>
                            <th className="text-left py-2 px-3 text-gray-600 font-medium">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {appointments.slice(0, 5).map((apt) => (
                            <tr key={apt.id} className="border-b border-gray-100 hover:bg-gray-50">
                              <td className="py-2 px-3 font-mono text-xs text-[#003366]">{apt.reference_id}</td>
                              <td className="py-2 px-3">{apt.full_name}</td>
                              <td className="py-2 px-3">{apt.country}</td>
                              <td className="py-2 px-3">{apt.appointment_date}</td>
                              <td className="py-2 px-3">
                                <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                                  {apt.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">No appointments yet.</p>
                  )}
                </div>
              </div>
            )}

            {/* Users Tab */}
            {activeTab === 'users' && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-[#003366] mb-4 flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>All Users ({users.length})</span>
                </h3>
                {users.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-2 px-3 text-gray-600 font-medium">ID</th>
                          <th className="text-left py-2 px-3 text-gray-600 font-medium">Name</th>
                          <th className="text-left py-2 px-3 text-gray-600 font-medium">Email</th>
                          <th className="text-left py-2 px-3 text-gray-600 font-medium">Passport</th>
                          <th className="text-left py-2 px-3 text-gray-600 font-medium">Country</th>
                          <th className="text-left py-2 px-3 text-gray-600 font-medium">Registered</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((user) => (
                          <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-2 px-3 text-gray-500">#{user.id}</td>
                            <td className="py-2 px-3 font-medium">{user.full_name}</td>
                            <td className="py-2 px-3 text-blue-600">{user.email}</td>
                            <td className="py-2 px-3 font-mono text-xs">{user.passport_number}</td>
                            <td className="py-2 px-3">{user.country}</td>
                            <td className="py-2 px-3 text-gray-500 text-xs">
                              {new Date(user.created_at).toLocaleDateString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">No users registered yet.</p>
                )}
              </div>
            )}

            {/* Appointments Tab */}
            {activeTab === 'appointments' && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-[#003366] mb-4 flex items-center space-x-2">
                  <Calendar className="h-5 w-5" />
                  <span>All Appointments ({appointments.length})</span>
                </h3>
                {appointments.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-2 px-3 text-gray-600 font-medium">Reference</th>
                          <th className="text-left py-2 px-3 text-gray-600 font-medium">Name</th>
                          <th className="text-left py-2 px-3 text-gray-600 font-medium">Email</th>
                          <th className="text-left py-2 px-3 text-gray-600 font-medium">Country</th>
                          <th className="text-left py-2 px-3 text-gray-600 font-medium">Center</th>
                          <th className="text-left py-2 px-3 text-gray-600 font-medium">Date</th>
                          <th className="text-left py-2 px-3 text-gray-600 font-medium">Time</th>
                          <th className="text-left py-2 px-3 text-gray-600 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {appointments.map((apt) => (
                          <tr key={apt.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-2 px-3 font-mono text-xs text-[#003366]">{apt.reference_id}</td>
                            <td className="py-2 px-3 font-medium">{apt.full_name}</td>
                            <td className="py-2 px-3 text-blue-600 text-xs">{apt.email}</td>
                            <td className="py-2 px-3">{apt.country}</td>
                            <td className="py-2 px-3 text-xs">{apt.center}</td>
                            <td className="py-2 px-3">{apt.appointment_date}</td>
                            <td className="py-2 px-3">{apt.appointment_time}</td>
                            <td className="py-2 px-3">
                              <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                                {apt.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">No appointments yet.</p>
                )}
              </div>
            )}

            {/* Interviews Tab */}
            {activeTab === 'interviews' && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-[#003366] mb-4 flex items-center space-x-2">
                  <Video className="h-5 w-5" />
                  <span>Interview Sessions</span>
                </h3>
                <div className="text-center py-12 text-gray-500">
                  <Video className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                  <p>Interview management coming soon.</p>
                  <p className="text-sm mt-1">Configure Agora credentials to enable video interviews.</p>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
