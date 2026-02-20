import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AppointmentForm from '@/components/appointment/AppointmentForm';
import InterviewSection from '@/components/interview/InterviewSection';
import { CheckCircle } from 'lucide-react';

const GERMANY_CENTERS = [
  'Berlin - German Embassy Visa Section',
  'Munich - Consulate General',
  'Frankfurt - Visa Application Centre',
  'Hamburg - German Consulate',
  'Düsseldorf - Visa Processing Centre',
];

const GERMANY_SERVICES = [
  'Job Seeker Visa',
  'Work Visa (§18)',
  'EU Blue Card',
  'Residence Permit',
  'Document Legalization',
  'Apostille Services',
];

export default function GermanyPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-4 mb-6">
            <span className="text-6xl">🇩🇪</span>
            <div>
              <h1 className="text-4xl font-bold">Germany</h1>
              <p className="text-gray-300 text-lg mt-1">Auswärtiges Amt - Federal Foreign Office</p>
            </div>
          </div>
          <p className="text-gray-300 text-lg max-w-3xl">
            Official German visa and immigration services. Process job seeker visas, work permits, 
            EU Blue Cards, and document legalization through the Federal Foreign Office.
          </p>
        </div>
      </section>

      <section className="bg-white py-10 px-4 border-b">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {GERMANY_SERVICES.map((service) => (
              <div key={service} className="flex items-start space-x-2 text-sm">
                <CheckCircle className="h-4 w-4 text-yellow-500 flex-shrink-0 mt-0.5" />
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
                <h2 className="text-xl font-bold text-[#003366] mb-4">German Visa Services</h2>
                <div className="space-y-4 text-sm text-gray-700">
                  <p>
                    Germany offers various visa categories for skilled workers, job seekers, and 
                    professionals. The Federal Foreign Office processes all visa applications 
                    through German embassies and consulates worldwide.
                  </p>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <h3 className="font-semibold text-yellow-800 mb-2">Required Documents</h3>
                    <ul className="space-y-1 text-yellow-700">
                      <li>• Valid passport (6+ months validity)</li>
                      <li>• Completed visa application form</li>
                      <li>• Biometric photographs</li>
                      <li>• Proof of qualifications</li>
                      <li>• Health insurance proof</li>
                    </ul>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h3 className="font-semibold text-blue-800 mb-2">Processing Times</h3>
                    <ul className="space-y-1 text-blue-700">
                      <li>• Job Seeker Visa: 4-6 weeks</li>
                      <li>• Work Visa: 4-8 weeks</li>
                      <li>• EU Blue Card: 4-6 weeks</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <AppointmentForm country="Germany" centers={GERMANY_CENTERS} />
            </div>
          </div>
          <InterviewSection country="Germany" />
        </div>
      </section>

      <Footer />
    </main>
  );
}
