import { useTranslations, useLocale } from 'next-intl';

export default function Footer() {
  const t = useTranslations('common');
  const locale = useLocale();

  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Lawyer Blog</h3>
            <p className="text-gray-400">
              Professional legal insights and expertise
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href={`/${locale}`} className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href={`/${locale}/blog`} className="hover:text-white transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href={`/${locale}/cv`} className="hover:text-white transition-colors">
                  CV
                </a>
              </li>
              <li>
                <a href={`/${locale}/contact`} className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <p className="text-gray-400">
              Get in touch for legal consultation
            </p>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Lawyer Blog. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

