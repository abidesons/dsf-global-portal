import Link from 'next/link';
import { Globe, Shield, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#003366] text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Globe className="h-8 w-8 text-yellow-400" />
              <div>
                <span className="font-bold text-xl">DSF Global Portal</span>
                <span className="block text-xs text-blue-200">International Document Services</span>
              </div>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed">
              Official portal for international document services, appointment booking, 
              and visa processing across 6 countries. Secure, reliable, and efficient.
            </p>
            <div className="flex items-center space-x-2 mt-4 text-sm text-blue-200">
              <Shield className="h-4 w-4 text-green-400" />
              <span>SSL Secured & GDPR Compliant</span>
            </div>
          </div>

          {/* Countries */}
          <div>
            <h3 className="font-semibold text-yellow-400 mb-4">Country Portals</h3>
            <ul className="space-y-2 text-sm text-blue-200">
              {[
                { name: '🇦🇪 UAE Portal', href: '/uae' },
                { name: '🇨🇦 Canada Portal', href: '/canada' },
                { name: '🇸🇬 Singapore Portal', href: '/singapore' },
                { name: '🇩🇪 Germany Portal', href: '/germany' },
                { name: '🇦🇺 Australia Portal', href: '/australia' },
                { name: '🇬🇧 UK Portal', href: '/uk' },
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-yellow-400 mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-blue-200">
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+1 (800) DSF-GLOBAL</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>support@dsf-global.com</span>
              </li>
              <li className="mt-4">
                <Link
                  href="/admin/login"
                  className="text-yellow-400 hover:text-yellow-300 transition-colors font-medium"
                >
                  Admin Portal →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-700 mt-8 pt-8 text-center text-sm text-blue-300">
          <p>© {new Date().getFullYear()} DSF Global Portal. All rights reserved.</p>
          <p className="mt-1">Authorized Government Document Processing Service</p>
        </div>
      </div>
    </footer>
  );
}
