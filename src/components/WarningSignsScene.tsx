import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Clock, Globe, ShieldAlert } from 'lucide-react';
import { SceneWrapper } from './SceneWrapper';
export function WarningSignsScene() {
  const signs = [{
    icon: <Clock className="w-6 h-6 text-amber-500" />,
    title: 'Urgency & Fear',
    desc: "Attackers want you to panic so you don't think.",
    delay: 0.5
  }, {
    icon: <Globe className="w-6 h-6 text-amber-500" />,
    title: 'Suspicious Links',
    desc: "The URL didn't match the real email provider's website.",
    delay: 1.5
  }, {
    icon: <ShieldAlert className="w-6 h-6 text-amber-500" />,
    title: 'Generic Greetings',
    desc: "Real services usually use your name, not 'User'.",
    delay: 2.5
  }];
  return <SceneWrapper title="Red Flags Recap" subtitle="Did you spot these warning signs?">
      <div className="grid grid-cols-1 gap-4 w-full max-w-3xl">
        {signs.map((sign, index) => <motion.div key={index} initial={{
        x: -50,
        opacity: 0
      }} animate={{
        x: 0,
        opacity: 1
      }} transition={{
        delay: sign.delay,
        duration: 0.5
      }} className="bg-white p-4 rounded-xl shadow-lg border-l-8 border-amber-500 flex items-center gap-4">
            <div className="bg-amber-100 p-3 rounded-full flex-shrink-0">
              {sign.icon}
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-0.5">
                {sign.title}
              </h3>
              <p className="text-base text-gray-600">{sign.desc}</p>
            </div>
          </motion.div>)}
      </div>
    </SceneWrapper>;
}