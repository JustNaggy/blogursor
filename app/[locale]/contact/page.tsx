import { useTranslations, getTranslations } from 'next-intl';
import { generateMetadata } from '@/lib/seo';
import ContactForm from '@/components/ContactForm';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale });
  return generateMetadata({
    title: `${t('contact.title')} - Lawyer Blog`,
    description: t('contact.subtitle'),
    locale,
    url: `/${locale}/contact`,
  });
}

export default async function ContactPage({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('contact.title')}</h1>
        <p className="text-xl text-gray-600">{t('contact.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">{t('contact.title')}</h2>
          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-semibold mb-2">{t('contact.address')}</h3>
              <p>123 Legal Street<br />Istanbul, Turkey 34000</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">{t('contact.phone')}</h3>
              <p>+90 (212) 123 4567</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">{t('contact.emailLabel')}</h3>
              <p>contact@lawyerblog.com</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">{t('contact.send')}</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}

