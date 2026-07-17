import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';

// Industries Served — new homepage section (brief §4).
// Sits between "Our Expertise" and the Metrics band, on the dark teal background.
const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'av', label: 'Autonomous Vehicles' },
  { key: 'health', label: 'Healthcare' },
  { key: 'logistics', label: 'Logistics' },
];

const INDUSTRIES = [
  {
    slug: 'drone',
    industry: 'av',
    tag: 'Autonomous Vehicles',
    title: 'Autonomous VTOL Drone',
    outcome: 'Actionable intelligence from the skies — transforming monitoring and management of large geographic areas.',
  },
  {
    slug: 'mobility',
    industry: 'av',
    tag: 'Autonomous Vehicles',
    title: 'Edge-AI for Real-time Mobility',
    outcome: 'Intelligent, real-time decisions locally — lower costs, enhanced data security, and faster autonomous operations.',
  },
  {
    slug: 'medical',
    industry: 'health',
    tag: 'Healthcare',
    title: 'Annotation for Precision Diagnostics',
    outcome: 'High-stakes medical imaging demands pixel-perfect annotation — where accuracy directly impacts patient outcomes.',
    medical: true,
  },
  {
    slug: 'logistics',
    industry: 'logistics',
    tag: 'Logistics',
    title: 'Computer Vision for Container Inspection',
    outcome: 'Replacing manual inspection with AI-powered damage detection at port gates — reducing dwell time and disputes at scale.',
  },
];

// Per-vertical industry icon (brief §3.3 card template). Teal stroke, current site style.
const IndustryIcon = ({ slug }) => {
  const common = {
    width: 26, height: 26, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round',
  };
  switch (slug) {
    case 'drone': // quadcopter
      return (
        <svg {...common}>
          <path d="M9 9l3 3 3-3-3-3-3 3zM12 12l0 0" />
          <circle cx="5" cy="5" r="2" /><circle cx="19" cy="5" r="2" />
          <circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" />
          <path d="M6.5 6.5L9.5 9.5M17.5 6.5L14.5 9.5M6.5 17.5L9.5 14.5M17.5 17.5L14.5 14.5" />
        </svg>
      );
    case 'mobility': // car
      return (
        <svg {...common}>
          <path d="M5 11l1.5-4.5A2 2 0 018.4 5h7.2a2 2 0 011.9 1.5L19 11" />
          <rect x="3" y="11" width="18" height="6" rx="2" />
          <circle cx="7.5" cy="17" r="1.5" /><circle cx="16.5" cy="17" r="1.5" />
        </svg>
      );
    case 'medical': // heart + cross
      return (
        <svg {...common}>
          <path d="M12 20s-7-5.5-7-11a3.5 3.5 0 017-1 3.5 3.5 0 017 1c0 5.5-7 11-7 11z" />
          <path d="M12 7.5v5M9.5 10h5" />
        </svg>
      );
    case 'logistics': // shipping container
    default:
      return (
        <svg {...common}>
          <rect x="3" y="7" width="18" height="11" rx="1" />
          <path d="M7.5 7v11M12 7v11M16.5 7v11" />
        </svg>
      );
  }
};

const IndustryCard = ({ item }) => {
  const navigate = useNavigate();
  const goToPage = () => navigate(`/industries/${item.slug}`);

  return (
    <div
      onClick={goToPage}
      className="bg-white rounded-[24px] shadow-lg overflow-hidden cursor-pointer transform transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 flex flex-col"
    >
      <div className="bg-gradient-to-b from-[#e8f4f3] to-white p-6 flex flex-col flex-grow">
        <div className="w-12 h-12 rounded-xl bg-[#d8f0e9] flex items-center justify-center mb-4 text-[#203e40]">
          <IndustryIcon slug={item.slug} />
        </div>
        <span className="self-start bg-[#203e40] text-white text-[11px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full mb-4">
          {item.tag}
        </span>
        <h3 className="text-xl lg:text-2xl font-bold text-[#203e40] mb-3">{item.title}</h3>
        <p className="text-[#5d7574] text-sm lg:text-base leading-relaxed flex-grow">{item.outcome}</p>

        {item.medical && (
          <div className="mt-4 bg-[#d8f0e9] border-l-4 border-[#203e40] rounded-md px-4 py-3 text-sm text-[#203e40] font-medium">
            Reviewed by empaneled doctors →{' '}
            {/* Inner link must NOT be a nested anchor inside a clickable card (brief §3.4):
                stop propagation so the card's onClick doesn't also fire. */}
            <Link
              to="/medical-experts"
              onClick={(e) => e.stopPropagation()}
              className="underline font-bold hover:opacity-75"
            >
              Meet our experts
            </Link>
          </div>
        )}

        <div className="mt-5">
          <span className="text-[#203e40] font-medium text-base inline-flex items-center hover:underline">
            Read More
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
};

const IndustriesServed = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const visible = INDUSTRIES.filter(
    (i) => activeFilter === 'all' || i.industry === activeFilter
  );

  return (
    <div className="py-10 sm:py-16 md:py-20 px-4 sm:px-6 md:px-[46px] overflow-hidden">
      <div className="md:max-w-screen-xl w-auto mx-auto">
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-[#9fc7c0] text-sm font-bold tracking-[0.15em] uppercase mb-3">Industries</p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white"
          >
            Industries Served
          </motion.h1>
          <p className="text-white/70 text-base md:text-lg max-w-2xl mx-auto mt-4">
            Annotation that powers real-world AI across the industries that demand it most.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`px-5 py-2 rounded-full text-sm font-semibold border-2 transition-all duration-200 ${
                activeFilter === f.key
                  ? 'bg-white text-[#203e40] border-white'
                  : 'bg-transparent text-white/80 border-white/30 hover:border-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* 2x2 card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {visible.map((item) => (
            <IndustryCard key={item.slug} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default IndustriesServed;
