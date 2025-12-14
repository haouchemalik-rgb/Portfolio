/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // S'assurer que les fichiers statiques sont correctement servis
  async headers() {
    return [
      {
        source: '/models/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig





