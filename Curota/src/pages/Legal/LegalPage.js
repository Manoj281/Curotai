import React from 'react';

// Shared layout for the legal pages (brief §7). Renders a light hero, a
// "last updated" line, and each section as an H2 with body text.
// NOTE: section bodies are PLACEHOLDERS — these must be drafted/reviewed by a
// legal advisor before publishing (brief §7 notes).
const LegalPage = ({ title, lastUpdated, intro, sections }) => {
  return (
    <div className="bg-white">
      <div className="bg-[#f4faf9] border-b border-[#d8e9e7] px-6 md:px-[46px] py-14 md:py-20">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold text-[#203e40] mb-3">{title}</h1>
          <p className="text-[#5d7574] text-sm">Last updated: {lastUpdated}</p>
        </div>
      </div>

      <div className="px-6 md:px-[46px] py-12 md:py-16">
        <div className="max-w-3xl mx-auto">
          {intro && <p className="text-[#3c5453] leading-relaxed mb-10">{intro}</p>}
          {sections.map((s, i) => (
            <section key={i} className="mb-9">
              <h2 className="text-xl md:text-2xl font-bold text-[#203e40] mb-3">
                {i + 1}. {s.heading}
              </h2>
              <p className="text-[#3c5453] leading-relaxed">{s.body}</p>
            </section>
          ))}
          <p className="text-[11px] text-[#b08900] bg-[#fbf6e6] rounded px-3 py-2 mt-6">
            Placeholder content — to be drafted and reviewed by a legal advisor before publishing.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LegalPage;
