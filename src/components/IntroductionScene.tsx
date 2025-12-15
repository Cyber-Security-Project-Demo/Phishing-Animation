import React from 'react';
import { motion } from 'framer-motion';
import { Shield, AlertTriangle, Eye } from 'lucide-react';

export function IntroductionScene() {
  return (
    <div className="w-full h-full bg-white flex items-center justify-center relative overflow-hidden">
      {/* Background Animation Elements */}
      <motion.div
        className="absolute top-20 left-20 w-32 h-32 bg-blue-50 rounded-full"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
      />
      <motion.div
        className="absolute bottom-32 right-32 w-24 h-24 bg-gray-50 rounded-full"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
        }}
      />

      {/* Main Content */}
      <motion.div
        className="text-center text-gray-900 max-w-4xl px-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Icon */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
        >
          <div className="relative">
            <Shield className="w-24 h-24 text-blue-600" />
            <motion.div
              className="absolute -top-2 -right-2"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <AlertTriangle className="w-8 h-8 text-amber-500" />
            </motion.div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          className="text-6xl font-bold mb-4 text-gray-900"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Phishing Awareness Demo
        </motion.h1>

        {/* Subtitle */}
        <motion.h2
          className="text-2xl text-gray-600 mb-8 font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          Learn to Identify and Prevent Cyber Threats
        </motion.h2>

        {/* Description */}
        <motion.p
          className="text-xl text-gray-600 mb-12 leading-relaxed max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          This interactive demonstration will show you how phishing attacks work,
          how to recognize warning signs, and how to protect yourself online.
        </motion.p>

        {/* Features */}
        <motion.div
          className="flex justify-center gap-12 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Eye className="w-8 h-8 text-blue-600" />
            </div>
            <p className="text-gray-700 font-medium">Real Scenarios</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <AlertTriangle className="w-8 h-8 text-amber-600" />
            </div>
            <p className="text-gray-700 font-medium">Warning Signs</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Shield className="w-8 h-8 text-green-600" />
            </div>
            <p className="text-gray-700 font-medium">Protection Tips</p>
          </div>
        </motion.div>

        {/* Loading indicator */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 text-gray-600"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
            <span className="text-sm font-medium">Starting demonstration...</span>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}