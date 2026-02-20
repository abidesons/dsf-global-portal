import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AppointmentForm from '@/components/appointment/AppointmentForm';
import InterviewSection from '@/components/interview/InterviewSection';
import { CheckCircle } from 'lucide-react';

const CANADA_CENTERS = [
  'Toronto - IRCC Visa Application Centre',
  'Vancouver - Immigration Services Office',
  'Montreal - IRCC Processing Centre',
  'Calgary - Visa Application Centre',
  'Ottawa - IRCC Main Office',
];

const CANADA_SERVICES = [
  'Express Entry Application',
  'Work Permit Processing',
  'Permanent Residence (PR)',
  'Study Permit',
  'Visitor Visa',
  'Family Sponsorship',
];

export default function CanadaPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-gradient-to-r from-red-600 to-red-800 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-4 mb-6">
            <span className="text-6xl">🇨🇦</span>
            <div>
              <h1 className="text-4xl font-bold">Canada</h1>
              <p className="text-red-200 text-lg mt-1">Immigration, Refugees and Citizenship Canada (IRCC)</p>
            </div>
          </div>
          <p className="text-red-100 text-lg max-w-3xl">
            Official Canadian immigration services including Express Entry, work permits, 
            permanent residence applications, and document processing through IRCC.
          </p>
        </div>
      </section>

      <section className="bg-white py-10 px-4 border-b">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CANADA_SERVICES.map((service) => (
              <div key={service} className="flex items-start space-x-2 text-sm">
                <CheckCircle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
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
                <h2 className="text-xl font-bold text-[#003366] mb-4">Canada Immigration Services</h2>
                <div className="space-y-4 text-sm text-gray-700">
                  <p>
                    Immigration, Refugees and Citizenship Canada (IRCC) manages all immigration 
                    and citizenship applications. Our portal provides streamlined access to 
                    appointment booking and document processing services.
                  </p>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h3 className="font-semibold text-red-800 mb-2">Required Documents</h3>
                    <ul className="space-y-1 text-red-700">
                      <li>• Valid passport (minimum 6 months validity)</li>
                      <li>• Completed IMM forms</li>
                      <li>• Proof of funds</li>
                      <li>• Educational credentials</li>
                      <li>• Employment records</li>
                    </ul>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h3 className="font-semibold text-blue-800 mb-2">Processing Times</h3>
                    <ul className="space-y-1 text-blue-700">
                      <li>• Express Entry: 6 months</li>
                      <li>• Work Permit: 2-8 weeks</li>
                      <li>• Visitor Visa: 2-4 weeks</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <AppointmentForm country="Canada" centers={CANADA_CENTERS} />
            </div>
          </div>
          <InterviewSection country="Canada" />
        </div>
      </section>

      <Footer />
    </main>
  );
}
