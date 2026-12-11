import Preloader from '@/components/Preloader';
import Nav from '@/components/Nav';
import SiteEffects from '@/components/SiteEffects';
import Hero from '@/components/sections/Hero';
import Product from '@/components/sections/Product';
import Features from '@/components/sections/Features';
import Story from '@/components/sections/Story';
import Audience from '@/components/sections/Audience';
import Livekeeping from '@/components/sections/Livekeeping';
import WhyTally from '@/components/sections/WhyTally';
import GetStarted from '@/components/sections/GetStarted';
import Pricing from '@/components/sections/Pricing';
import Faqs from '@/components/sections/Faqs';
import FinalCta from '@/components/sections/FinalCta';
import DemoBooking from '@/components/sections/DemoBooking';
import Footer from '@/components/sections/Footer';
import { SITE } from '@/lib/site';
import { FAQS } from '@/lib/content';

const ORG_ID = `${SITE.url}/#organization`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'Intouch',
      alternateName: 'Intouch Globaltech',
      url: SITE.url,
      logo: { '@type': 'ImageObject', url: `${SITE.url}/logo.png`, width: 413, height: 120 },
      email: SITE.email,
      telephone: SITE.phoneHref,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: SITE.phoneHref,
        email: SITE.email,
        areaServed: 'IN',
        availableLanguage: ['en'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.title,
      inLanguage: 'en',
      publisher: { '@id': ORG_ID },
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE.url}/#faqs`,
      url: SITE.url,
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

// Escape "<" so content can never close the script element early.
const jsonLdHtml = JSON.stringify(jsonLd).replace(/</g, '\\u003c');

export default function Home() {
  return (
    <>
      <Preloader />
      <Nav />
      <main id="main">
        <Hero />
        <Product />
        <Features />
        <Story />
        <Audience />
        <Livekeeping />
        <WhyTally />
        <GetStarted />
        <Pricing />
        <Faqs />
        <FinalCta />
        <DemoBooking />
      </main>
      <Footer />
      <SiteEffects />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml }} />
    </>
  );
}
