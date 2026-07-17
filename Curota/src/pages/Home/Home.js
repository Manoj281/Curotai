// pages/Home/Home.js
import React from 'react';
import HeroSection from '../../components/home/HeroSection';
import PitCrewSection from '../../components/home/PitCrewSection';
import WelcomeSection from '../../components/home/AnnotationServices';
import WelcomeToCurota from '../../components/home/WelcomeToCurota';
//import Cast from '../../components/home/Cast';
import CaseStudies from '../../components/home/CaseStudies';
import FeaturedArticles from '../../components/home/FeaturedArticles';
import Matrix from '../../components/home/Matrixs'
import IndustriesServed from '../../components/home/IndustriesServed';
import PocBanner from '../../components/home/PocBanner';

const Home = () => {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <PitCrewSection />

      <div className="bg-[#203e40] pt-10 sm:pt-10 ">
        <WelcomeToCurota />
        <WelcomeSection />
        <PocBanner />
        <IndustriesServed />
        <Matrix/>
        <CaseStudies/>
        <FeaturedArticles/>
      </div>
    </div>
  );
};

export default Home;