import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'

// Ce projet n'héberge plus que le CMS : le front public est le site Astro.
// Les anciennes URLs de ce domaine sont indexées, on les renvoie donc vers
// leur équivalent — la structure /:collection/:id est identique des deux côtés.
const FRONT_URL = 'https://arthur-paumier-fr.vercel.app'

// Tout est redirigé sauf ce qui fait tourner Payload. Les redirects Next
// passent AVANT le système de fichiers, d'où robots.txt dans les exclusions.
const PUBLIC_PATH = '/:path((?!admin$|admin/|api$|api/|_next/|robots\\.txt$).*)'

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/', destination: FRONT_URL, permanent: true },
      {
        source: PUBLIC_PATH,
        destination: `${FRONT_URL}/:path`,
        permanent: true,
      },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**'
      },
    ],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },
}

export default withPayload(nextConfig)
