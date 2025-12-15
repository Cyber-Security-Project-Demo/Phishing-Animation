import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Lock, ExternalLink } from 'lucide-react';
import { SceneWrapper } from './SceneWrapper';
export function PhishingEmailScene() {
  return <SceneWrapper title="Step 2: The Lure" subtitle="The email uses fear and urgency to trick you.">
      <div className="w-full bg-white rounded-xl shadow-2xl p-6 border border-gray-200 max-w-3xl relative overflow-hidden">
        {/* Watermark */}
        <div className="absolute top-2 right-2 text-red-100 font-black text-5xl rotate-12 pointer-events-none select-none">
          FAKE
        </div>

        {/* Email Header */}
        <div className="border-b border-gray-200 pb-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                @
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900">
                  Email Security Team
                </h3>
                <p className="text-gray-500 text-xs">
                  security@email-verify-account.com
                </p>
              </div>
            </div>
            <div className="text-gray-400 text-xs">To: You</div>
          </div>
          <motion.div initial={{
          scale: 0.9,
          opacity: 0
        }} animate={{
          scale: 1,
          opacity: 1
        }} transition={{
          delay: 0.5
        }} className="bg-red-50 border border-red-200 rounded-lg p-2 flex items-center gap-2 text-red-700 text-sm">
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            <span className="font-semibold">
              Action Required: Verify your email to prevent account deletion
            </span>
          </motion.div>
        </div>

        {/* Email Body */}
        <div className="space-y-3 text-base text-gray-700">
          <p>Dear User,</p>
          <p>
            We detected unusual login attempts to your email account. To protect
            your data, you must verify your identity within{' '}
            <span className="font-bold text-red-600">24 hours</span>.
          </p>
          <p>
            Failure to verify will result in{' '}
            <span className="font-bold text-red-600">
              permanent account deletion
            </span>{' '}
            and loss of all emails.
          </p>

          <div className="py-4 flex justify-center">
            <motion.button initial={{
            scale: 1
          }} animate={{
            scale: [1, 1.05, 1]
          }} transition={{
            repeat: Infinity,
            duration: 1.5
          }} className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold text-lg shadow-lg flex items-center gap-2">
              <Lock className="w-4 h-4" />
              VERIFY EMAIL NOW
            </motion.button>
          </div>

          <p className="text-xs text-gray-500">
            Link:{' '}
            <span className="text-blue-500 underline">
              http://email-verify-secure.net/login
            </span>
          </p>
        </div>

        {/* Cursor Click Animation */}
        <motion.div initial={{
        opacity: 0,
        x: 200,
        y: 200
      }} animate={{
        opacity: [0, 1, 1, 0],
        x: [200, 0, 0, 0],
        y: [200, 0, 0, 0],
        scale: [1, 1, 0.8, 1]
      }} transition={{
        delay: 2.5,
        duration: 2,
        times: [0, 0.4, 0.6, 1]
      }} className="absolute left-1/2 top-1/2 ml-8 mt-8 pointer-events-none">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 3L10.07 19.97L12.58 12.58L19.97 10.07L3 3Z" fill="black" stroke="white" strokeWidth="2" />
          </svg>
          <motion.div initial={{
          scale: 0,
          opacity: 0
        }} animate={{
          scale: 2,
          opacity: 0
        }} transition={{
          delay: 3.1,
          duration: 0.5
        }} className="absolute -top-4 -left-4 w-12 h-12 rounded-full border-2 border-blue-500" />
        </motion.div>
      </div>
    </SceneWrapper>;
}