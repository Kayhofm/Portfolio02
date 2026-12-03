import type { NextConfig } from 'next'
import createMDX from '@next/mdx'

const nextConfig: NextConfig = {
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  images: {
    // Keep optimized images cached for 31 days to limit Vercel image usage.
    // To replace an image sooner, give the new file a new name.
    minimumCacheTTL: 2678400,
  },
  eslint: {
    // Disable ESLint during builds
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Allow TypeScript warnings during builds
    ignoreBuildErrors: false,
  },
  // Add any other Next.js config options here
}

const withMDX = createMDX({
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
})

export default withMDX(nextConfig)