import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AppointmentForm from '@/components/appointment/AppointmentForm';
import InterviewSection from '@/components/interview/InterviewSection';
import { Shield, FileText, Building2, CheckCircle } from 'lucide-react';

const UAE_CENTERS = [
  'Dubai - Ministry of Foreign Affairs Main Office',
  'Abu Dhabi - MOFA Central Office',
  'Sharjah - Document Services Center',
  'Ajman - Government Services Hub',
  'Ras Al Khaimah - Official Services Center',
];

const UAE_SERVICES = [
  'Document Attestation (MOFA)',
  'Employment Visa Processing',
  'Business Setup Documentation',
  'Educational Certificate Attestation',
  'Marriage Certificate Attestation',
  'Commercial Document Legalization',
];

export default function UAEPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-r from-green-700 to-green-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-4 mb-6">
            <span className="text-6xl">🇦🇪</span>
            <div>
              <h1 className="text-4xl font-bold">United Arab Emirates</h1>
              <p className="text-green-200 text-lg mt-1">Ministry of Foreign Affairs & International Cooperation</p>
            </div>
          </div>
          <p className="text-green-100 text-lg max-w-3xl">
            Official UAE document attestation, employment visa processing, and government document services. 
            All documents processed through the Ministry of Foreign Affairs (MOFA).
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="bg-white py-10 px-4 border-b">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {UAE_SERVICES.map((service) => (
              <div key={service} className="flex items-start space-x-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Info */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-[#003366] mb-4 flex items-center space-x-2">
                  <Building2 className="h-5 w-5" />
                  <span>UAE Document Services</span>
                </h2>
                <div className="space-y-4 text-sm text-gray-700">
                  <p>
                    The UAE Ministry of Foreign Affairs (MOFA) provides official attestation services 
                    for all types of documents including educational certificates, commercial documents, 
                    and personal documents.
                  </p>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h3 className="font-semibold text-green-800 mb-2">Required Documents</h3>
                    <ul className="space-y-1 text-green-700">
                      <li>• Original passport (valid for 6+ months)</li>
                      <li>• Passport-size photographs (white background)</li>
                      <li>• Original documents for attestation</li>
                      <li>• Completed application form</li>
                      <li>• Processing fee payment receipt</li>
                    </ul>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h3 className="font-semibold text-blue-800 mb-2">Processing Times</h3>
                    <ul className="space-y-1 text-blue-700">
                      <li>• Standard: 5-7 working days</li>
                      <li>• Express: 2-3 working days</li>
                      <li>• Urgent: Same day (subject to availability)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-[#003366] mb-4 flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>Official PDF Documents</span>
                </h2>
                <p className="text-sm text-gray-600 mb-4">
                  Generate official UAE MOFA attestation documents with your appointment details.
                </p>
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Shield className="h-4 w-4 text-green-500" />
                  <span>Documents include official watermarks and reference numbers</span>
                </div>
              </div>
            </div>

            {/* Right: Appointment Form */}
            <div>
              <AppointmentForm country="UAE" centers={UAE_CENTERS} />
            </div>
          </div>

          {/* Interview Section */}
          <InterviewSection country="UAE" />
        </div>
      </section>

      <Footer />
    </main>
  );
}
