import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';

// Reusable industry case-study page (brief §5). One template, data-driven by slug.
// The "In Indian context" column from the source slides is intentionally dropped
// to keep the site globally applicable (brief §5).
const INDUSTRIES = {
  drone: {
    tag: 'Autonomous Vehicles',
    title: 'Autonomous VTOL Drone',
    subheading: 'Actionable intelligence from the skies — transforming monitoring and management of large geographic areas.',
    whyItMatters: [
      'Efficient & economical long-duration aerial surveillance across industries.',
      'Quick deployment to remote, hazardous, or difficult-to-reach areas.',
      'Real-time insights from a unique aerial perspective.',
    ],
    annotationTypes: ['Segmentation', 'Polygon', 'Bounding Box'],
  },
  mobility: {
    tag: 'Autonomous Vehicles',
    title: 'Edge-AI for Real-time Mobility',
    subheading: 'Intelligent, real-time decisions locally — lower costs, enhanced data security, and faster autonomous operations.',
    whyItMatters: [
      'Local decision-making and real-time responsiveness without cloud dependency.',
      'High-speed performance in limited-connectivity environments.',
      'Minimizes data transfer, reduces cost, and processes sensitive data locally.',
    ],
    annotationTypes: ['LiDAR point cloud', 'Bounding Box', 'Keypoint'],
  },
  medical: {
    tag: 'Healthcare',
    title: 'Annotation for Precision Diagnostics',
    subheading: 'High-stakes medical imaging demands pixel-perfect annotation — where accuracy directly impacts patient outcomes.',
    whyItMatters: [
      'CT/MRI scans, pathology slides, and X-rays require pixel-level precision for tumor segmentation and organ boundary detection.',
      'Errors in annotation have direct patient-safety consequences.',
      'AI-assisted diagnostics require consistently labeled training data across scanner types and institutions.',
    ],
    annotationTypes: ['Semantic segmentation', 'Polygon (lesion boundaries)', 'Keypoint (anatomical landmarks)', 'Classification'],
    medical: true,
    note: 'HIPAA-aligned data handling.',
  },
  logistics: {
    tag: 'Logistics',
    title: 'Computer Vision for Automated Container Inspection',
    subheading: 'Replacing manual inspection with AI-powered damage detection at port gates — reducing dwell time and insurance disputes at scale.',
    whyItMatters: [
      'Manual container inspection is slow, inconsistent, and costly at scale.',
      'Computer-vision models trained on annotated damage imagery flag dents, cracks, and corrosion at port gates automatically.',
      'Enables real-time gate-in / gate-out inspection from camera feeds with damage-severity classification.',
    ],
    annotationTypes: ['Bounding box (damage location)', 'Polygon (damage extent)', 'Classification (damage type + severity)', 'Video frame annotation'],
  },
};

const scrollToContact = () => {
  const el = document.getElementById('contactUS');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const IndustryDetail = () => {
  const { slug } = useParams();
  const data = INDUSTRIES[slug];

  if (!data) return <Navigate to="/" replace />;

  return (
    <div className="bg-white">
      {/* Page hero */}
      <div className="bg-[#203e40] text-white px-6 md:px-[46px] py-16 md:py-24">
        <div className="max-w-screen-xl mx-auto">
          <span className="inline-block bg-white/15 text-white text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full mb-5">
            {data.tag}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold mb-5 max-w-4xl">{data.title}</h1>
          <p className="text-white/80 text-lg md:text-xl max-w-3xl leading-relaxed">{data.subheading}</p>
        </div>
      </div>

      {/* Two-column: Why it matters / Curota advantage */}
      <div className="px-6 md:px-[46px] py-16 md:py-20">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Why it matters */}
          <div className="bg-[#f4faf9] border border-[#d8e9e7] rounded-2xl p-8">
            <h2 className="text-sm font-bold tracking-[0.12em] uppercase text-[#203e40] mb-6">Why it matters</h2>
            <ul className="space-y-4">
              {data.whyItMatters.map((point, i) => (
                <li key={i} className="flex gap-3 text-[#3c5453] leading-relaxed">
                  <span className="mt-2 w-2 h-2 rounded-full bg-[#203e40] flex-shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Curota advantage */}
          <div className="bg-[#d8f0e9] rounded-2xl p-8">
            <h2 className="text-sm font-bold tracking-[0.12em] uppercase text-[#203e40] mb-6">Curota advantage</h2>
            <p className="text-[#203e40] font-semibold text-lg mb-6">
              Precise annotation = Accurate model = Reliable decision making
            </p>
            <p className="text-xs font-bold tracking-wider uppercase text-[#5d7574] mb-3">Annotation types used</p>
            <div className="flex flex-wrap gap-2 mb-2">
              {data.annotationTypes.map((t, i) => (
                <span key={i} className="bg-white text-[#203e40] text-sm font-medium px-3 py-1 rounded-full border border-[#bcd9d3]">
                  {t}
                </span>
              ))}
            </div>
            {data.note && <p className="text-[#3c5453] text-sm mt-5">{data.note}</p>}

            {/* Empaneled doctors callout (brief §4.3.1) — only on the medical card/page */}
            {data.medical && (
              <div className="mt-6 bg-white rounded-xl border border-[#bcd9d3] px-5 py-4 text-sm text-[#203e40]">
                Annotations quality-reviewed by empaneled medical doctors.{' '}
                <Link to="/medical-experts" className="font-bold underline hover:opacity-75">
                  Meet our medical experts →
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-screen-xl mx-auto mt-14 text-center">
          <button
            onClick={scrollToContact}
            className="bg-[#203e40] text-white font-semibold px-8 py-3 rounded-full hover:bg-[#16302f] transition-colors"
          >
            Start Free POC
          </button>
          <p className="text-[#5d7574] text-sm mt-3">Submit a sample dataset and receive annotated results before signing anything.</p>
        </div>
      </div>
    </div>
  );
};

export default IndustryDetail;
