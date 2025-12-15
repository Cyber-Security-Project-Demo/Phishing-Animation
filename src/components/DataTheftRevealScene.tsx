import React from 'react';
import { motion } from 'framer-motion';
import { User, Skull, FileText, ArrowRight } from 'lucide-react';
import { SceneWrapper } from './SceneWrapper';
export function DataTheftRevealScene() {
  return <SceneWrapper title="Step 4: The Theft" subtitle="Your data goes straight to the attacker.">
      <div className="w-full h-64 flex items-center justify-between px-8 relative max-w-4xl">
        {/* Victim Side */}
        <div className="flex flex-col items-center gap-3 z-10">
          <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center border-4 border-gray-300">
            <User className="w-10 h-10 text-gray-500" />
          </div>
          <div className="text-lg font-bold text-gray-700">You</div>
        </div>

        {/* Connection Line */}
        <div className="absolute left-20 right-20 top-1/2 h-2 bg-gray-200 -translate-y-6 rounded-full overflow-hidden">
          <motion.div initial={{
          x: '-100%'
        }} animate={{
          x: '100%'
        }} transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'linear'
        }} className="w-full h-full bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-50" />
        </div>

        {/* Flying Data Packets */}
        <div className="absolute left-24 right-24 top-1/2 -translate-y-6 h-10 pointer-events-none">
          {[0, 1, 2].map(i => <motion.div key={i} initial={{
          x: 0,
          opacity: 0,
          scale: 0.5
        }} animate={{
          x: 350,
          opacity: [0, 1, 1, 0],
          scale: 1
        }} transition={{
          duration: 2,
          delay: i * 0.8,
          repeat: Infinity,
          ease: 'easeInOut'
        }} className="absolute left-0 top-0 bg-white border-2 border-red-500 text-red-600 px-2 py-1 rounded shadow-lg font-mono font-bold text-xs flex items-center gap-1">
              <FileText className="w-3 h-3" />
              {i === 0 ? 'PASSWORD' : i === 1 ? 'EMAIL' : 'PERSONAL DATA'}
            </motion.div>)}
        </div>

        {/* Attacker Side */}
        <div className="flex flex-col items-center gap-3 z-10">
          <motion.div animate={{
          scale: [1, 1.1, 1]
        }} transition={{
          duration: 2,
          repeat: Infinity
        }} className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center border-4 border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.5)]">
            <Skull className="w-10 h-10 text-red-600" />
          </motion.div>
          <div className="text-lg font-bold text-red-600">Attacker</div>
        </div>
      </div>

      <motion.div initial={{
      opacity: 0,
      y: 20
    }} animate={{
      opacity: 1,
      y: 0
    }} transition={{
      delay: 1
    }} className="bg-red-600 text-white px-5 py-2 rounded-full font-bold text-lg flex items-center gap-2 mt-6">
        <AlertTriangleIcon />
        ACCOUNT COMPROMISED
      </motion.div>
    </SceneWrapper>;
}
function AlertTriangleIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
      <line x1="12" y1="9" x2="12" y2="13"></line>
      <line x1="12" y1="17" x2="12.01" y2="17"></line>
    </svg>;
}