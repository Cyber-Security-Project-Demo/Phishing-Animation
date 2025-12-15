import React from 'react';
import { motion } from 'framer-motion';
import { Mail, AlertCircle, Star, Inbox } from 'lucide-react';
import { SceneWrapper } from './SceneWrapper';
export function EmailInboxScene() {
  return <SceneWrapper title="Step 1: The Trap" subtitle="A suspicious email arrives in the inbox...">
      <div className="w-full bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-200 max-w-4xl">
        {/* Fake Header */}
        <div className="bg-gray-100 p-3 border-b border-gray-200 flex items-center gap-3">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <div className="flex-1 bg-white h-7 rounded-md border border-gray-300 flex items-center px-3 text-gray-400 text-sm">
            Search mail...
          </div>
        </div>

        {/* Inbox List */}
        <div className="divide-y divide-gray-100">
          {/* Normal Emails */}
          <div className="p-3 flex items-center gap-3 opacity-50">
            <Star className="w-4 h-4 text-gray-300" />
            <div className="flex-1">
              <div className="font-semibold text-gray-700 text-sm">
                Newsletter Weekly
              </div>
              <div className="text-gray-500 text-xs">
                Your weekly digest is here...
              </div>
            </div>
            <div className="text-gray-400 text-xs">10:30 AM</div>
          </div>

          {/* Phishing Email - Animated Entrance */}
          <motion.div initial={{
          x: -50,
          opacity: 0,
          backgroundColor: '#ffffff'
        }} animate={{
          x: 0,
          opacity: 1,
          backgroundColor: ['#ffffff', '#FEF2F2', '#FEF2F2']
        }} transition={{
          delay: 0.5,
          duration: 0.5
        }} className="p-3 flex items-center gap-3 border-l-4 border-red-500 relative">
            <motion.div animate={{
            scale: [1, 1.2, 1]
          }} transition={{
            repeat: Infinity,
            duration: 2
          }}>
              <AlertCircle className="w-5 h-5 text-red-500" />
            </motion.div>
            <div className="flex-1">
              <div className="font-bold text-gray-900 text-base">
                EMAIL SECURITY ALERT
              </div>
              <div className="text-gray-600 text-sm">
                Urgent: Verify your email account immediately or...
              </div>
            </div>
            <div className="text-red-500 font-bold text-xs">Just now</div>

            {/* Cursor Animation */}
            <motion.div initial={{
            opacity: 0,
            x: 100,
            y: 100
          }} animate={{
            opacity: 1,
            x: 0,
            y: 0
          }} transition={{
            delay: 2,
            duration: 0.8
          }} className="absolute right-8 bottom-2 pointer-events-none">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 3L10.07 19.97L12.58 12.58L19.97 10.07L3 3Z" fill="black" stroke="white" strokeWidth="2" />
              </svg>
            </motion.div>
          </motion.div>

          <div className="p-3 flex items-center gap-3 opacity-50">
            <Star className="w-4 h-4 text-gray-300" />
            <div className="flex-1">
              <div className="font-semibold text-gray-700 text-sm">
                Team Updates
              </div>
              <div className="text-gray-500 text-xs">
                Meeting notes from Monday...
              </div>
            </div>
            <div className="text-gray-400 text-xs">Yesterday</div>
          </div>
        </div>
      </div>
    </SceneWrapper>;
}