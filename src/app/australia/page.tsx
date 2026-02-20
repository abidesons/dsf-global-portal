import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AppointmentForm from '@/components/appointment/AppointmentForm';
import InterviewSection from '@/components/interview/InterviewSection';
import { CheckCircle } from 'lucide-react';

const AUSTRALIA_CENTERS = [
  'Sydney - Department of Home Affairs',
  'Melbourne - Visa Application Centre',
  'Brisbane - Immigration Services Office',
  'Perth - Home Affairs Processing Centre',
  'Adelaide - Visa Application Centre',
];

const AUSTRALIA_SERVICES = [
  'Skilled Migration (189/190)',
  'Employer Sponsorship (482)',
  'Working Holiday Visa',
  'Student Visa',
  'Partner Visa',
  'Business Innovation Visa',
];

export default function AustraliaPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-4 mb-6">
            <span className="text-6xl">🇦🇺</span>
            <div>
              <h1 className="text-4xl font-bold">Australia</h1>
              <p className="text-blue-200 text-lg mt-1">Department of Home Affairs</p>
            </div>
          </div>
          <p className="text-blue-100 text-lg max-w-3xl">
            Official Australian immigration and visa services through the Department of Home Affairs. 
            Process skilled migration, employer sponsorship, and various visa subclasses.
          </p>
        </div>
      </section>

      <section className="bg-white py-10 px-4 border-b">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {AUSTRALIA_SERVICES.map((service) => (
              <div key={service} className="flex items-start space-x-2 text-sm">
                <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-[#003366] mb-4">Australian Immigration Services</h2>
                <div className="space-y-4 text-sm text-gray-700">
                  <p>
                    The Department of Home Affairs manages Australia&apos;s immigration program. 
                    Our portal provides appointment booking for visa applications, biometrics, 
                    and document submission services.
                  </p>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h3 className="font-semibold text-blue-800 mb-2">Required Documents</h3>
                    <ul className="space-y-1 text-blue-700">
                      <li>• Valid passport</li>
                      <li>• Skills assessment results</li>
                      <li>• English language test results</li>
                      <li>• Health examination results</li>
                      <li>• Police clearance certificates</li>
                    </ul>
                  </div>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <h3 className="font-semibold text-yellow-800 mb-2">Processing Times</h3>
                    <ul className="space-y-1 text-yellow-700">
                      <li>• Skilled Migration: 6-12 months</li>
                      <li>• 482 Visa: 2-4 months</li>
                      <li>• Working Holiday: 1-4 weeks</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <AppointmentForm country="Australia" centers={AUSTRALIA_CENTERS} />
            </div>
          </div>
          <InterviewSection country="Australia" />
        </div>
      </section>

      <Footer />
    </main>
  );
}
