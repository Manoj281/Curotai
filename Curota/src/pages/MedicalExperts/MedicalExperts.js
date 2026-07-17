import React from 'react';

// Our Empaneled Medical Experts (brief §4.3.1).
// NOTE: doctor profiles are PLACEHOLDERS — confirm which doctors have consented to be
// named publicly before publishing (brief §4.3.1 note), then replace the entries below.
const DOCTORS = [
  { name: 'Dr. [Name]', creds: '[MD, Credentials]', specialty: 'Radiology', bio: 'Board-certified radiologist with subspecialty focus in thoracic and abdominal imaging. Brings years of clinical reading experience to the annotation review process.' },
  { name: 'Dr. [Name]', creds: '[MD, Credentials]', specialty: 'Pathology', bio: 'Practicing pathologist specialising in digital pathology and histopathology region-of-interest review for AI training datasets.' },
  { name: 'Dr. [Name]', creds: '[MD, Credentials]', specialty: 'Oncology', bio: 'Clinical oncologist adjudicating lesion and tumor-boundary labels for consistency with clinical decision-making standards.' },
];

const scrollToContact = () => {
  const el = document.getElementById('contactUS');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const MedicalExperts = () => {
  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="bg-[#203e40] text-white px-6 md:px-[46px] py-16 md:py-24">
        <div className="max-w-screen-xl mx-auto">
          <span className="inline-block bg-white/15 text-white text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full mb-5">
            Healthcare
          </span>
          <h1 className="text-3xl md:text-5xl font-bold mb-5">Our Empaneled Medical Experts</h1>
          <p className="text-white/80 text-lg md:text-xl max-w-3xl leading-relaxed">
            Every medical imaging annotation we produce is reviewed and signed off by a practicing, credentialed physician with relevant subspecialty expertise before it leaves our pipeline.
          </p>
        </div>
      </div>

      {/* Why physician review */}
      <div className="px-6 md:px-[46px] py-16 md:py-20">
        <div className="max-w-screen-xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-[#203e40] mb-6">Why Physician Review Changes Everything</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-[#3c5453] leading-relaxed">
            <p>
              Annotation for healthcare AI must be held to the same standard of rigor as clinical documentation. Our medical reviewers actively flag ambiguous labels, adjudicate disagreements between annotators, and apply subspecialty clinical judgment that no general-purpose annotator can replicate.
            </p>
            <p>
              All medical annotations undergo a mandatory two-stage review. Stage one: a specialist annotator trained in DICOM tools and clinical imaging standards performs the initial label. Stage two: an empaneled physician from the relevant subspecialty reviews every label for clinical accuracy and signs off before delivery. No annotation ships on a single pass.
            </p>
          </div>
        </div>
      </div>

      {/* Doctors */}
      <div className="bg-[#f4faf9] px-6 md:px-[46px] py-16 md:py-20">
        <div className="max-w-screen-xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-[#203e40] mb-3 text-center">Meet the Physicians Behind the Labels</h2>
          <p className="text-[#5d7574] text-center max-w-2xl mx-auto mb-12">
            Each empaneled expert brings active clinical practice and subspecialty knowledge directly to the annotation review process.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DOCTORS.map((doc, i) => (
              <div key={i} className="bg-white rounded-2xl border border-[#d8e9e7] p-7 shadow-sm">
                <div className="w-16 h-16 rounded-full bg-[#d8f0e9] flex items-center justify-center mb-5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#203e40]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-[#203e40]">{doc.name}</h3>
                <p className="text-[#5d7574] text-sm mb-3">{doc.creds}</p>
                <span className="inline-block bg-[#d8f0e9] text-[#203e40] text-xs font-semibold px-3 py-1 rounded-full mb-4">
                  {doc.specialty}
                </span>
                <p className="text-[#3c5453] text-sm leading-relaxed">{doc.bio}</p>
                <p className="text-[11px] text-[#b08900] bg-[#fbf6e6] rounded px-2 py-1 mt-4">
                  Placeholder — replace with the actual doctor's details once consent is confirmed.
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="px-6 md:px-[46px] py-16 text-center">
        <button
          onClick={scrollToContact}
          className="bg-[#203e40] text-white font-semibold px-8 py-3 rounded-full hover:bg-[#16302f] transition-colors"
        >
          Start Free POC
        </button>
        <p className="text-[#5d7574] text-sm mt-3">Submit a sample dataset and receive annotated results before signing anything.</p>
      </div>
    </div>
  );
};

export default MedicalExperts;
