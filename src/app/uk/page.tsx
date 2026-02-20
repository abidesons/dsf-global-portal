import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AppointmentForm from '@/components/appointment/AppointmentForm';
import InterviewSection from '@/components/interview/InterviewSection';
import { CheckCircle } from 'lucide-react';

const UK_CENTERS = [
  'London - UK Visas and Immigration (UKVI)',
  'Manchester - Visa Application Centre',
  'Birmingham - UKVI Processing Centre',
  'Edinburgh - Scotland Visa Centre',
  'Cardiff - Wales Visa Application Centre',
];

const UK_SERVICES = [
  'Skilled Worker Visa',
  'Global Talent Visa',
  'Health & Care Worker Visa',
  'Student Visa',
  'Document Apostille',
  'Indefinite Leave to Remain',
];

export default function UKPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-gradient-to-r from-blue-900 to-red-800 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-4 mb-6">
            <span className="text-6xl">🇬🇧</span>
            <div>
              <h1 className="text-4xl font-bold">United Kingdom</h1>
              <p className="text-blue-200 text-lg mt-1">UK Visas and Immigration (UKVI)</p>
            </div>
          </div>
          <p className="text-blue-100 text-lg max-w-3xl">
            Official UK visa and immigration services through UK Visas and Immigration. 
            Process Skilled Worker visas, Global Talent visas, and document apostille services.
          </p>
        </div>
      </section>

      <section className="bg-white py-10 px-4 border-b">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {UK_SERVICES.map((service) => (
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
                <h2 className="text-xl font-bold text-[#003366] mb-4">UK Immigration Services</h2>
                <div className="space-y-4 text-sm text-gray-700">
                  <p>
                    UK Visas and Immigration (UKVI) is responsible for making decisions on 
                    applications to enter, stay in, and become a citizen of the UK. 
                    Our portal streamlines the appointment booking process.
                  </p>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h3 className="font-semibold text-blue-800 mb-2">Required Documents</h3>
                    <ul className="space-y-1 text-blue-700">
                      <li>• Valid passport</li>
                      <li>• Certificate of Sponsorship (CoS)</li>
                      <li>• English language qualification</li>
                      <li>• Tuberculosis test results (if applicable)</li>
                      <li>• Bank statements (3 months)</li>
                    </ul>
                  </div>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h3 className="font-semibold text-red-800 mb-2">Processing Times</h3>
                    <ul className="space-y-1 text-red-700">
                      <li>• Skilled Worker: 3 weeks</li>
                      <li>• Global Talent: 3-8 weeks</li>
                      <li>• Student Visa: 3 weeks</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <AppointmentForm country="UK" centers={UK_CENTERS} />
            </div>
          </div>
          <InterviewSection country="UK" />
        </div>
      </section>

      <Footer />
    </main>
  );
}
