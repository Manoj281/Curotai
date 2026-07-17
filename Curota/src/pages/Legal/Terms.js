import React from 'react';
import LegalPage from './LegalPage';

// Terms of Use (brief §7.2). Section list is per the brief; copy is placeholder.
const SECTIONS = [
  { heading: 'Acceptance of terms', body: 'By accessing or using the Curota.ai website, you agree to be bound by these Terms of Use. If you do not agree, please do not use the site.' },
  { heading: 'Intellectual property', body: 'All content, logos, and copy on this website are owned by Curota.ai and protected by applicable intellectual-property laws.' },
  { heading: 'Permitted use', body: 'You may use this website for information and legitimate business enquiry only. Scraping, automated access, or any misuse of the site is prohibited.' },
  { heading: 'Disclaimer', body: 'Website content is provided "as is" without warranty of any kind regarding accuracy, completeness, or fitness for a particular purpose.' },
  { heading: 'Limitation of liability', body: 'Curota.ai is not liable for any direct or indirect damages arising from your use of, or inability to use, this website.' },
  { heading: 'Third-party links', body: 'This site may link to third-party websites. Curota.ai is not responsible for the content, policies, or practices of any external sites.' },
  { heading: 'Governing law', body: 'These Terms are governed by and construed in accordance with the applicable governing law and jurisdiction.' },
  { heading: 'Contact us', body: 'For any questions about these Terms, contact us at hello@curota.ai.' },
];

const Terms = () => (
  <LegalPage
    title="Terms of Use"
    lastUpdated="June 2026"
    intro="These Terms of Use govern how visitors may use the Curota.ai website. They are separate from any client service agreement."
    sections={SECTIONS}
  />
);

export default Terms;
