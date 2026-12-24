import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Reso Events - Official Events Portal',
    short_name: 'Reso Events',
    description: 'Join the ultimate coding challenges, hackathons, and technical workshops at Reso, MMMUT.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0505',
    theme_color: '#dc2626',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
      {
        src: '/og-image.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/og-image.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
