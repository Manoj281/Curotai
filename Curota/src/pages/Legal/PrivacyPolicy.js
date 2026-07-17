import React from 'react';
import LegalPage from './LegalPage';

// Privacy Policy (brief §7.1). Section list is per the brief; copy is placeholder.
const SECTIONS = [
  { heading: 'Introduction', body: 'This Privacy Policy explains how Curota.ai collects, stores, and processes the personal data of visitors and customers when you use our website and services.' },
  { heading: 'Data we collect', body: 'We may collect your name, email address, company name, IP address, and cookie data when you contact us, request a POC, or browse the site.' },
  { heading: 'How we use your data', body: 'We use your data to respond to enquiries, deliver and improve our services, and — only where you have opted in — to send you relevant marketing communications.' },
  { heading: 'Data storage & retention', body: 'Your data is stored securely and retained only for as long as necessary to fulfil the purposes described in this policy or as required by law.' },
  { heading: 'Third-party processors', body: 'We may share data with trusted third-party processors that support our operations, such as hosting, analytics, and CRM providers, under appropriate data-processing terms.' },
  { heading: 'Your rights', body: 'You have the right to access, correct, or delete your personal data, and to object to or restrict its processing. Contact us to exercise any of these rights.' },
  { heading: 'Cookies', body: 'We use cookies to operate the site and understand how it is used. You can control cookies through your browser settings and our cookie consent banner.' },
  { heading: 'Contact us', body: 'For any questions about this policy or your data, contact us at hello@curota.ai.' },
];

const PrivacyPolicy = () => (
  <LegalPage
    title="Privacy Policy"
    lastUpdated="June 2026"
    intro="A Privacy Policy describing how Curota.ai collects, stores, and processes visitor and customer data."
    sections={SECTIONS}
  />
);

export default PrivacyPolicy;
