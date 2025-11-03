'use client'

import dynamic from 'next/dynamic'
import { Suspense } from 'react'

const CaseOpening = dynamic(() => import('@/components/CaseOpening'), {
  ssr: false,
})

export default function Home() {
  return (
    <main style={{ width: '100vw', height: '100vh' }}>
      <Suspense fallback={<div style={{ color: 'white', textAlign: 'center', paddingTop: '50vh' }}>Loading...</div>}>
        <CaseOpening />
      </Suspense>
    </main>
  )
}
