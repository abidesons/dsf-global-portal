import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AppointmentForm from '@/components/appointment/AppointmentForm';
import InterviewSection from '@/components/interview/InterviewSection';
import { CheckCircle } from 'lucide-react';

const SINGAPORE_CENTERS = [
  'Singapore - MOM Services Centre (Bendemeer)',
  'Singapore - MOM Services Centre (Toa Payoh)',
  'Singapore - Employment Pass Services Centre',
  'Singapore - Work Pass Division',
];

const SINGAPORE_SERVICES = [
  'Employment Pass (EP)',
  'S Pass Application',
  'Work Permit',
  'Personalised Employment Pass',
  'EntrePass',
  'Dependent Pass',
];

export default function SingaporePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-gradient-to-r from-red-500 to-red-700 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-4 mb-6">
            <span className="text-6xl">🇸🇬</span>
            <div>
              <h1 className="text-4xl font-bold">Singapore</h1>
              <p className="text-red-200 text-lg mt-1">Ministry of Manpower (MOM)</p>
            </div>
          </div>
          <p className="text-red-100 text-lg max-w-3xl">
            Official Singapore work pass and employment services through the Ministry of Manpower. 
            Process Employment Passes, S Passes, and Work Permits efficiently.
          </p>
        </div>
      </section>

      <section className="bg-white py-10 px-4 border-b">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {SINGAPORE_SERVICES.map((service) => (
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
                <h2 className="text-xl font-bold text-[#003366] mb-4">Singapore Work Pass Services</h2>
                <div className="space-y-4 text-sm text-gray-700">
                  <p>
                    The Ministry of Manpower (MOM) regulates Singapore&apos;s workforce and manages 
                    all work pass applications. Our portal provides streamlined appointment booking 
                    for all MOM services.
                  </p>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h3 className="font-semibold text-red-800 mb-2">EP Requirements</h3>
                    <ul className="space-y-1 text-red-700">
                      <li>• Minimum salary: SGD 5,000/month</li>
                      <li>• Recognized degree/professional qualifications</li>
                      <li>• Job offer from Singapore employer</li>
                      <li>• Valid passport</li>
                    </ul>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h3 className="font-semibold text-blue-800 mb-2">Processing Times</h3>
                    <ul className="space-y-1 text-blue-700">
                      <li>• Employment Pass: 3 weeks</li>
                      <li>• S Pass: 3 weeks</li>
                      <li>• Work Permit: 1 week</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <AppointmentForm country="Singapore" centers={SINGAPORE_CENTERS} />
            </div>
          </div>
          <InterviewSection country="Singapore" />
        </div>
      </section>

      <Footer />
    </main>
  );
}
