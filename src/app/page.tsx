import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { FileText, Calendar, Video, Shield, Globe, CheckCircle } from 'lucide-react';

const countries = [
  {
    name: 'United Arab Emirates',
    code: 'UAE',
    flag: '🇦🇪',
    href: '/uae',
    color: 'from-green-600 to-green-800',
    description: 'Ministry of Foreign Affairs attestation, employment visas, and document services',
    services: ['Document Attestation', 'Employment Visa', 'Business Setup'],
  },
  {
    name: 'Canada',
    code: 'CA',
    flag: '🇨🇦',
    href: '/canada',
    color: 'from-red-600 to-red-800',
    description: 'Immigration, Express Entry, and Canadian document processing services',
    services: ['Express Entry', 'Work Permit', 'PR Application'],
  },
  {
    name: 'Singapore',
    code: 'SG',
    flag: '🇸🇬',
    href: '/singapore',
    color: 'from-red-500 to-red-700',
    description: 'MOM work passes, employment passes, and Singapore document services',
    services: ['Employment Pass', 'S Pass', 'Work Permit'],
  },
  {
    name: 'Germany',
    code: 'DE',
    flag: '🇩🇪',
    href: '/germany',
    color: 'from-yellow-600 to-gray-800',
    description: 'German visa, residence permit, and document legalization services',
    services: ['Job Seeker Visa', 'Residence Permit', 'Document Legalization'],
  },
  {
    name: 'Australia',
    code: 'AU',
    flag: '🇦🇺',
    href: '/australia',
    color: 'from-blue-600 to-blue-800',
    description: 'Australian skilled migration, employer sponsorship, and visa services',
    services: ['Skilled Migration', 'Employer Sponsorship', '482 Visa'],
  },
  {
    name: 'United Kingdom',
    code: 'UK',
    flag: '🇬🇧',
    href: '/uk',
    color: 'from-blue-800 to-red-700',
    description: 'UK Skilled Worker visa, Global Talent, and document services',
    services: ['Skilled Worker Visa', 'Global Talent', 'Document Apostille'],
  },
];

const features = [
  {
    icon: FileText,
    title: 'Official PDF Documents',
    description: 'Generate authentic-looking official documents for 6 countries with proper formatting and security features.',
  },
  {
    icon: Calendar,
    title: 'Appointment Booking',
    description: 'Schedule appointments at official centers with instant confirmation and QR code generation.',
  },
  {
    icon: Video,
    title: 'Online Interviews',
    description: 'Conduct video, voice, or text-based interviews with our secure WebRTC platform.',
  },
  {
    icon: Shield,
    title: 'Secure & Encrypted',
    description: 'All data is encrypted with industry-standard security. JWT authentication and HTTPS enforced.',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="dsf-gradient text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <Globe className="h-16 w-16 text-yellow-400" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            DSF Global Portal
          </h1>
          <p className="text-xl md:text-2xl text-blue-200 mb-4">
            International Document Services & Appointment System
          </p>
          <p className="text-lg text-blue-300 max-w-3xl mx-auto mb-10">
            Official portal for document processing, appointment booking, and interview scheduling 
            across UAE, Canada, Singapore, Germany, Australia, and the United Kingdom.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/uae"
              className="px-8 py-3 bg-yellow-500 text-gray-900 font-bold rounded-lg hover:bg-yellow-400 transition-colors text-lg"
            >
              Get Started
            </Link>
            <Link
              href="#countries"
              className="px-8 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-blue-900 transition-colors text-lg"
            >
              View Countries
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b shadow-sm py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '6', label: 'Countries Served' },
              { value: '50K+', label: 'Documents Processed' },
              { value: '99.9%', label: 'Uptime' },
              { value: '24/7', label: 'Support Available' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-bold text-[#003366]">{stat.value}</div>
                <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Country Selector */}
      <section id="countries" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#003366] mb-4">
              Select Your Destination Country
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Choose from our 6 supported countries to access country-specific document services, 
              appointment booking, and interview scheduling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {countries.map((country) => (
              <Link
                key={country.code}
                href={country.href}
                className="country-card bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className={`bg-gradient-to-r ${country.color} p-6 text-white`}>
                  <div className="flex items-center space-x-3">
                    <span className="text-5xl">{country.flag}</span>
                    <div>
                      <h3 className="text-xl font-bold">{country.name}</h3>
                      <span className="text-sm opacity-80">DSF Portal</span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 text-sm mb-4">{country.description}</p>
                  <div className="space-y-2">
                    {country.services.map((service) => (
                      <div key={service} className="flex items-center space-x-2 text-sm text-gray-700">
                        <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span>{service}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <span className="text-[#003366] font-semibold text-sm hover:underline">
                      Access Portal →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#003366] mb-4">
              Portal Features
            </h2>
            <p className="text-gray-600 text-lg">
              Everything you need for international document processing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="text-center p-6 rounded-xl bg-gray-50 hover:bg-blue-50 transition-colors">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-[#003366] rounded-full">
                    <feature.icon className="h-6 w-6 text-yellow-400" />
                  </div>
                </div>
                <h3 className="font-bold text-[#003366] mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#003366] text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-blue-200 text-lg mb-8">
            Select your destination country and begin your document processing journey today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {countries.slice(0, 3).map((country) => (
              <Link
                key={country.code}
                href={country.href}
                className="px-6 py-3 bg-white text-[#003366] font-bold rounded-lg hover:bg-yellow-400 transition-colors"
              >
                {country.flag} {country.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
