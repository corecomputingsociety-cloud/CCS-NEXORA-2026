/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { CommunitySection } from './components/CommunitySection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { RegistrationSection } from './components/RegistrationSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F4F7FC] text-[#0B2A5C]">
        <Navbar />
        <main>
          <HeroSection />
          <RegistrationSection />
          <AboutSection />
          <CommunitySection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
