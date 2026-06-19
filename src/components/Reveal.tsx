import { type ReactNode } from 'react'
import { motion, type Variants } from 'framer-motion'

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

const variants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
    transition: { duration: 0 },
  },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

export default function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      custom={delay}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.div>
  )
}
