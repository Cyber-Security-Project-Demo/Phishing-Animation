import React, { useEffect, useState, Component } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { IntroductionScene } from './components/IntroductionScene';
import { EmailInboxScene } from './components/EmailInboxScene';
import { PhishingEmailScene } from './components/PhishingEmailScene';
import { FakeLoginScene } from './components/FakeLoginScene';
import { DataTheftRevealScene } from './components/DataTheftRevealScene';
import { WarningSignsScene } from './components/WarningSignsScene';
import { ProtectionTipsScene } from './components/ProtectionTipsScene';
import { ClosingScene } from './components/ClosingScene';
// Scene configuration with duration in milliseconds
const SCENES = [{
  component: IntroductionScene,
  duration: 6000
}, {
  component: EmailInboxScene,
  duration: 4000
}, {
  component: PhishingEmailScene,
  duration: 5000
}, {
  component: FakeLoginScene,
  duration: 5000
}, {
  component: DataTheftRevealScene,
  duration: 4000
}, {
  component: WarningSignsScene,
  duration: 5000
}, {
  component: ProtectionTipsScene,
  duration: 5000
}, {
  component: ClosingScene,
  duration: 3000
}];
export function App() {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  useEffect(() => {
    const sceneDuration = SCENES[currentSceneIndex].duration;
    // Scene timer
    const timer = setTimeout(() => {
      setCurrentSceneIndex(prev => (prev + 1) % SCENES.length);
    }, sceneDuration);
    return () => {
      clearTimeout(timer);
    };
  }, [currentSceneIndex]);
  const CurrentSceneComponent = SCENES[currentSceneIndex].component;
  return <div className="w-full h-screen bg-gray-50 overflow-hidden font-sans text-gray-900">
      {/* Main Stage */}
      <main className="w-full h-full relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div key={currentSceneIndex} initial={{
          opacity: 0,
          scale: 0.98
        }} animate={{
          opacity: 1,
          scale: 1
        }} exit={{
          opacity: 0,
          scale: 1.02
        }} transition={{
          duration: 0.5
        }} className="absolute inset-0">
            <CurrentSceneComponent />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>;
}