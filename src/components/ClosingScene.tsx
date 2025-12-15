import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { SceneWrapper } from './SceneWrapper';
export function ClosingScene() {
  return <SceneWrapper className="bg-gradient-to-br from-blue-50 to-indigo-50">
      <motion.div initial={{
      scale: 0
    }} animate={{
      scale: 1
    }} transition={{
      type: 'spring',
      stiffness: 260,
      damping: 20
    }} className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center shadow-2xl mb-6">
        <ShieldCheck className="w-12 h-12 text-white" />
      </motion.div>

      <motion.h1 initial={{
      opacity: 0,
      y: 20
    }} animate={{
      opacity: 1,
      y: 0
    }} transition={{
      delay: 0.5
    }} className="text-5xl font-black text-gray-900 text-center mb-4">
        Think Before You Click
      </motion.h1>

      <motion.p initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} transition={{
      delay: 1
    }} className="text-xl text-gray-600 text-center max-w-2xl">
        Real companies never ask for your password via email.
        <br />
        <span className="font-bold text-blue-600 mt-3 block">
          Stay Safe Online.
        </span>
      </motion.p>

      <motion.div initial={{
      width: '0%'
    }} animate={{
      width: '100%'
    }} transition={{
      duration: 3,
      ease: 'linear'
    }} className="absolute bottom-0 left-0 h-2 bg-blue-500" />
    </SceneWrapper>;
}