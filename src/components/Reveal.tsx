import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
  media?: boolean
  y?: number
}

export function Reveal({
  children,
  delay = 0,
  className,
  media = false,
  y = 14,
}: RevealProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y,
        filter: 'blur(6px)',
        scale: media ? 0.97 : 1,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        scale: 1,
      }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.78,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
