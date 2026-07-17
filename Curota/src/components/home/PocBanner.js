import React from 'react';

// Free POC callout banner (brief §2.3) — secondary reinforcement for users
// who scroll past the hero. Sits between Our Expertise and Industries Served.
const scrollToContact = () => {
  const el = document.getElementById('contactUS');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const PocBanner = () => {
  return (
    <div className="px-4 sm:px-6 md:px-[46px] py-10 md:py-14">
      <div className="max-w-screen-xl mx-auto bg-[#d8f0e9] rounded-3xl px-6 md:px-12 py-10 md:py-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-[#203e40] mb-3">Try Before You Commit</h2>
        <p className="text-[#3c5453] text-base md:text-lg max-w-2xl mx-auto mb-7">
          We offer a free POC engagement — submit a sample dataset and receive annotated
          results before signing any contract.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={scrollToContact}
            className="bg-[#203e40] text-white font-semibold px-7 py-3 rounded-full hover:bg-[#16302f] transition-colors"
          >
            Start Free POC
          </button>
          <button
            onClick={scrollToContact}
            className="bg-white text-[#203e40] font-semibold px-7 py-3 rounded-full border border-[#bcd9d3] hover:bg-[#eef7f5] transition-colors"
          >
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
};

export default PocBanner;
