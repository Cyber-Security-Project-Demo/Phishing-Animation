import React from 'react';
import { motion } from 'framer-motion';
interface SceneWrapperProps {
  children: ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
}
export function SceneWrapper({
  children,
  className = '',
  title,
  subtitle
}: SceneWrapperProps) {
  return <motion.div initial={{
    opacity: 0,
    scale: 0.95
  }} animate={{
    opacity: 1,
    scale: 1
  }} exit={{
    opacity: 0,
    scale: 1.05
  }} transition={{
    duration: 0.6,
    ease: 'easeInOut'
  }} className={`w-full h-full flex flex-col items-center justify-center p-4 ${className}`}>
      {(title || subtitle) && <div className="mb-4 mt-8 text-center space-y-1 flex-shrink-0">
          {title && <motion.h2 initial={{
        y: -20,
        opacity: 0
      }} animate={{
        y: 0,
        opacity: 1
      }} transition={{
        delay: 0.3
      }} className="text-3xl font-bold text-gray-900">
              {title}
            </motion.h2>}
          {subtitle && <motion.p initial={{
        y: -20,
        opacity: 0
      }} animate={{
        y: 0,
        opacity: 1
      }} transition={{
        delay: 0.4
      }} className="text-lg text-gray-600">
              {subtitle}
            </motion.p>}
        </div>}
      <div className="w-full max-w-5xl flex-1 flex flex-col items-center justify-center relative overflow-hidden">
        {children}
      </div>
    </motion.div>;
}