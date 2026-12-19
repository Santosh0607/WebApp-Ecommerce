'use client'

import dynamic from 'next/dynamic'

// Fabric needs a browser canvas. Keep the editor out of server prerendering.
const DesignStudio = dynamic(() => import('./DesignStudio'), {
  ssr: false,
  loading: () => <p role="status">Loading design studio…</p>,
})

export default function DesignPage() {
  return <DesignStudio />
}
