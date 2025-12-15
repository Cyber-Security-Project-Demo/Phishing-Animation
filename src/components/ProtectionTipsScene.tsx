import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, MousePointer, Lock, Phone } from 'lucide-react';
import { SceneWrapper } from './SceneWrapper';
export function ProtectionTipsScene() {
  const tips = [{
    icon: <MousePointer className="w-5 h-5" />,
    text: 'Hover over links before clicking to see the real URL',
    color: 'bg-blue-100 text-blue-600'
  }, {
    icon: <Lock className="w-5 h-5" />,
    text: 'Never enter passwords from an email link',
    color: 'bg-purple-100 text-purple-600'
  }, {
    icon: <Phone className="w-5 h-5" />,
    text: 'Enable Two-Factor Authentication (2FA)',
    color: 'bg-green-100 text-green-600'
  }];
  return <SceneWrapper title="How to Stay Safe" subtitle="Follow these simple rules to protect yourself.">
      <div className="w-full max-w-4xl grid grid-cols-1 gap-5">
        {tips.map((tip, index) => <motion.div key={index} initial={{
        scale: 0.8,
        opacity: 0
      }} animate={{
        scale: 1,
        opacity: 1
      }} transition={{
        delay: index * 1.2,
        type: 'spring'
      }} className="bg-white rounded-2xl p-4 shadow-xl flex items-center gap-4 border border-gray-100">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${tip.color}`}>
              {tip.icon}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-0.5">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-xs font-bold text-green-500 uppercase tracking-wider">
                  Safety Tip #{index + 1}
                </span>
              </div>
              <p className="text-lg font-bold text-gray-800 leading-tight">
                {tip.text}
              </p>
            </div>
          </motion.div>)}
      </div>
    </SceneWrapper>;
}