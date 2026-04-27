// src/components/charts/BigNumber.tsx
'use client'
import { motion } from 'framer-motion'
import type { BigNumberData } from '@/types/infographic'

interface Props {
  data: BigNumberData
  color?: string
  compact?: boolean
}

export function BigNumber({ data, color = '#C8102E', compact = false }: Props) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: compact ? '8px' : '24px', gap: '8px' }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        style={{
          fontFamily: 'var(--ff-display)',
          fontSize: compact ? '28px' : '64px',
          fontWeight: 900,
          color,
          lineHeight: 1,
        }}
      >
        {data.value}
        {data.unit && (
          <span style={{ fontSize: compact ? '14px' : '28px', marginLeft: '4px' }}>{data.unit}</span>
        )}
      </motion.div>
      {!compact && (
        <p style={{ fontFamily: 'var(--ff-sans)', fontSize: '14px', color: '#767676', maxWidth: '280px', lineHeight: 1.5 }}>
          {data.context}
        </p>
      )}
    </div>
  )
}
