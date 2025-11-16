import { getTranslations } from 'next-intl/server';
import { generateMetadata, generatePersonStructuredData } from '@/lib/seo';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkHtml from 'remark-html';

async function getCVContent(locale: string) {
  const cvPath = path.join(process.cwd(), 'content', `cv-${locale}.md`);
  
  if (!fs.existsSync(cvPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(cvPath, 'utf8');
  const { data, content } = matter(fileContents);

  const processedContent = await remark()
    .use(remarkHtml)
    .process(content);

  return {
    ...data,
    contentHtml: processedContent.toString(),
  };
}

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale });
  return generateMetadata({
    title: `${t('cv.title')} - Lawyer Blog`,
    description: `Professional CV and experience`,
    locale,
    url: `/${locale}/cv`,
  });
}

export default async function CVPage({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations();
  const cvData = await getCVContent(locale);

  const structuredData = generatePersonStructuredData(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">{t('cv.title')}</h1>
        
        {cvData ? (
          <div className="bg-white rounded-lg shadow-md p-8">
            <div
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: cvData.contentHtml || '' }}
            />
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-8">
            <p className="text-gray-600 mb-4">
              {locale === 'tr' 
                ? 'CV içeriği henüz eklenmemiş. content/cv-tr.md dosyasını oluşturun.'
                : 'CV content not yet added. Please create content/cv-en.md file.'}
            </p>
          </div>
        )}
      </div>
    </>
  );
}

