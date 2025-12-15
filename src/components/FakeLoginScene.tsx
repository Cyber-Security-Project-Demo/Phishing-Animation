import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, Lock } from 'lucide-react';
import { SceneWrapper } from './SceneWrapper';
export function FakeLoginScene() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // Auto-typing effect
  useEffect(() => {
    const emailText = 'victim@example.com';
    const passText = '••••••••••••';
    let timeout: NodeJS.Timeout;
    const typeEmail = (i: number) => {
      if (i <= emailText.length) {
        setEmail(emailText.slice(0, i));
        timeout = setTimeout(() => typeEmail(i + 1), 100);
      } else {
        timeout = setTimeout(() => typePassword(0), 500);
      }
    };
    const typePassword = (i: number) => {
      if (i <= passText.length) {
        setPassword(passText.slice(0, i));
        timeout = setTimeout(() => typePassword(i + 1), 100);
      }
    };
    timeout = setTimeout(() => typeEmail(0), 1000);
    return () => clearTimeout(timeout);
  }, []);
  return <SceneWrapper title="Step 3: The Fake Site" subtitle="It looks real, but check the address bar...">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-2xl overflow-hidden border border-gray-300">
        {/* Fake Browser Bar */}
        <div className="bg-gray-100 p-2 border-b border-gray-300 flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <div className="flex-1 bg-white border border-red-300 rounded px-3 py-1 text-xs flex items-center gap-2 text-red-600">
            <Globe className="w-3 h-3" />
            <span className="font-mono">email-verify-secure.net/login</span>
          </div>
        </div>

        {/* Login Form */}
        <div className="p-8 flex flex-col items-center">
          <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl mb-4">
            @
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-1">
            Verify Your Email Account
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Sign in to confirm your identity
          </p>

          <div className="w-full space-y-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <input type="text" value={email} readOnly className="w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-50 text-sm" />
                {email.length > 0 && email.length < 18 && <motion.div animate={{
                opacity: [0, 1, 0]
              }} transition={{
                repeat: Infinity,
                duration: 0.8
              }} className="absolute right-3 top-2 w-0.5 h-5 bg-black" />}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <input type="text" value={password} readOnly className="w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-50 text-sm" />
                {password.length > 0 && password.length < 12 && <motion.div animate={{
                opacity: [0, 1, 0]
              }} transition={{
                repeat: Infinity,
                duration: 0.8
              }} className="absolute right-3 top-2 w-0.5 h-5 bg-black" />}
              </div>
            </div>

            <motion.button animate={{
            backgroundColor: password.length === 12 ? '#2563EB' : '#93C5FD',
            scale: password.length === 12 ? [1, 1.02, 1] : 1
          }} className="w-full bg-blue-300 text-white font-bold py-2 rounded-md mt-3 flex justify-center items-center gap-2 text-sm">
              <Lock className="w-4 h-4" />
              Verify Account
            </motion.button>
          </div>
        </div>
      </div>
    </SceneWrapper>;
}