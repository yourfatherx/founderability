import React from 'react';
// These components don't exist yet, but we're preparing the page structure.
// import Hero from '@/components/Hero';
// import Features from '@/components/Features';
// import UserJourney from '@/components/UserJourney';
// import Accommodations from '@/components/Accommodations';
// import FundingDirectory from '@/components/FundingDirectory';
// import FAQ from '@/components/FAQ';
// import WaitlistFooter from '@/components/WaitlistFooter';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* 
        <Hero />
        <Features />
        <UserJourney />
        <Accommodations />
        <FundingDirectory />
        <FAQ />
        <WaitlistFooter />
      */}
      <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center">
        <h1 className="text-6xl font-serif text-green-900 mb-6">
          FounderAbility
        </h1>
        <p className="text-xl text-neutral-600 max-w-2xl font-sans">
          The forest green design system is now active. 
          Ready to build out the high-fidelity Next.js components.
        </p>
      </div>
    </main>
  );
}
