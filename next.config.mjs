import withBundleAnalyzer from '@next/bundle-analyzer';

const analyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  
  typescript: {
    // Warning: This allows production builds to successfully complete even if
    // your project has TypeScript errors.
    ignoreBuildErrors: true,
  },
  
  // Enable experimental features for better performance
  experimental: {
    optimizePackageImports: [
      'framer-motion',
      'fuse.js',
      'react-syntax-highlighter',
      '@heroicons/react',
      '@lobehub/icons',
      'react-pdf',
      'react-dropzone',
      'antd',
    ],

    // Wrap client-side navigations in the browser's View Transitions API, so a
    // route change cross-fades instead of swapping instantly. Without it, going
    // from one lesson to the next replaces the whole page in a single frame,
    // which reads as a snap. Browsers without support navigate as before, and
    // the CSS honours prefers-reduced-motion.
    viewTransition: true,
  },

  // Exclude large public directories from serverless function bundles
  outputFileTracingExcludes: {
    '/api/guides/download': [
      './public/images/examples/**',
      './public/images/categories/**',
      './public/images/audit/**',
      './public/images/logos/**',
      './public/downloads/**',
      './public/handbook.pdf',
      './public/pdf.worker.min.js',
    ],
  },

  // Configure external image domains
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'commons.wikimedia.org',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'uxwing.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lobehub.com',
        pathname: '/**',
      },
    ],
  },

  // Security & Cache Headers
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      {
        source: '/',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, s-maxage=3600, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/patterns/:slug',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, s-maxage=3600, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/news/:slug',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, s-maxage=3600, stale-while-revalidate=86400',
          },
        ],
      },
    ];
  },

  // Redirects
  async redirects() {
    return [
      // The game page became a page of games (2026-12-22); shared links still work.
      { source: '/game', destination: '/games', permanent: true },
      {
        source: '/simulator',
        destination: '/prompts',
        permanent: true,
      },
      {
        source: '/simulator/:path*',
        destination: '/prompts',
        permanent: true,
      },
      {
        source: '/prompt-builder',
        destination: '/',
        permanent: true,
      },
      {
        source: '/prompt-builder/:path*',
        destination: '/',
        permanent: true,
      },
      // Dead pattern slugs → closest existing patterns
      {
        source: '/patterns/graceful-degradation',
        destination: '/patterns/graceful-handoff',
        permanent: true,
      },
      {
        source: '/patterns/onboarding-flow',
        destination: '/patterns/guided-learning',
        permanent: true,
      },
      {
        source: '/patterns/transparent-feedback',
        destination: '/patterns/feedback-loops',
        permanent: true,
      },
      // Cursor course rewrite (Oct 2026): lesson URLs are slugs of lesson titles,
      // so a retitled lesson keeps its old address alive here.
      {
        source: '/guides/cursor-learning-path/master-advanced-features',
        destination: '/guides/cursor-learning-path/models-approvals-and-the-browser',
        permanent: true,
      },
      {
        source: '/guides/cursor-learning-path/convert-designs-to-components',
        destination: '/guides/cursor-learning-path/from-figma-frame-to-working-code',
        permanent: true,
      },
      {
        source: '/guides/cursor-learning-path/customize-your-workspace',
        destination: '/guides/cursor-learning-path/teach-cursor-your-design-system-with-rules',
        permanent: true,
      },
      {
        source: '/guides/cursor-learning-path/chat-with-ai-cmd-l',
        destination: '/guides/cursor-learning-path/talk-to-the-agent-choose-the-right-mode',
        permanent: true,
      },
      {
        source: '/guides/cursor-learning-path/navigate-the-interface',
        destination: '/guides/cursor-learning-path/find-your-way-agents-window-and-editor',
        permanent: true,
      },
      {
        source: '/guides/cursor-learning-path/build-with-composer',
        destination: '/guides/cursor-learning-path/edit-your-prototype-with-design-mode',
        permanent: true,
      },
      // Removed guide
      {
        source: '/guides/replit-ai-learning-path',
        destination: '/guides/claude-code-learning-path',
        permanent: true,
      },
      // /favorites → homepage (favorites feature removed)
      {
        source: '/favorites',
        destination: '/',
        permanent: true,
      },
      // /audit → / (audit-first reposition May 2026: homepage IS the audit)
      // No wildcard /audit/:path* — would break /audit/results/[id] email deep-links.
      //
      // The `/audit` -> `/` redirect that lived here (added Apr 2026 when the
      // legacy multi-step flow was removed) is gone: `/audit` is a real page
      // again, the upload screen every CTA now points at. Note it was
      // `permanent: true`, so browsers that hit the old URL cached a 308
      // indefinitely — a returning visitor may still be bounced to `/` until
      // their cache clears. That degrades to exactly today's behaviour (they
      // land on the homepage), and new visitors, who are the ones clicking the
      // pattern CTAs, have nothing cached.
      // Deleted audit sub-routes (legacy multi-step flow removed Apr 2026; now repointed direct to / to avoid chained 301s)
      {
        source: '/audit/context',
        destination: '/',
        permanent: true,
      },
      {
        source: '/audit/upload',
        destination: '/',
        permanent: true,
      },
      {
        source: '/audit/analyze',
        destination: '/',
        permanent: true,
      },
      // Nav label "Guides" became "Courses" May 2026; URLs stay on /guides until Week 3 URL move.
      // /courses guesses route to live /guides pages so the new label doesn't 404.
      {
        source: '/courses',
        destination: '/guides',
        permanent: false,
      },
      {
        source: '/courses/:path*',
        destination: '/guides/:path*',
        permanent: false,
      },
    ];
  },

  // images: {
  //   // Enable better image formats (WebP, AVIF)
  //   formats: ['image/avif', 'image/webp'],
    
  //   // Common device widths for responsive images
  //   deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    
  //   // Size increments for responsive images
  //   imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    
  //   // Minimize image requests by caching aggressively
  //   minimumCacheTTL: 31536000, // 1 year
    
  //   // Disable the blur-up placeholder for large GIFs to improve performance
  //   dangerouslyAllowSVG: true,
  //   contentDispositionType: 'attachment',
    
  //   // Custom loader to handle GIF files more efficiently
  //   loader: 'default',
  // },

  // // Compress responses
  // compress: true,
  
  // // Enable webpack optimizations
  // webpack: (config, { isServer, dev }) => {
  //   if (!dev && !isServer) {
  //     // Split vendor chunks more aggressively
  //     config.optimization.splitChunks = {
  //       chunks: 'all',
  //       cacheGroups: {
  //         default: false,
  //         vendors: false,
  //         // Separate framework bundle
  //         framework: {
  //           chunks: 'all',
  //           name: 'framework',
  //           test: /(?<!node_modules.*)[\\/]node_modules[\\/](react|react-dom|scheduler|prop-types|use-subscription)[\\/]/,
  //           priority: 40,
  //           enforce: true,
  //         },
  //         // Separate large UI libraries
  //         motion: {
  //           name: 'motion',
  //           test: /[\\/]node_modules[\\/]framer-motion[\\/]/,
  //           priority: 30,
  //           enforce: true,
  //         },
  //         // Separate syntax highlighter
  //         syntaxHighlighter: {
  //           name: 'syntax-highlighter', 
  //           test: /[\\/]node_modules[\\/]react-syntax-highlighter[\\/]/,
  //           priority: 30,
  //           enforce: true,
  //         },
  //         // Separate search functionality
  //         search: {
  //           name: 'search',
  //           test: /[\\/]node_modules[\\/]fuse\.js[\\/]/,
  //           priority: 30,
  //           enforce: true,
  //         },
  //         // Common vendor libraries
  //         vendor: {
  //           name: 'vendor',
  //           test: /[\\/]node_modules[\\/]/,
  //           priority: 20,
  //           enforce: true,
  //         },
  //         // Common components
  //         commons: {
  //           name: 'commons',
  //           minChunks: 2,
  //           priority: 10,
  //           reuseExistingChunk: true,
  //         },
  //       },
  //     };
  //   }
  //   return config;
  // },

  // // Headers for caching
  // async headers() {
  //   return [
  //     {
  //       source: '/images/:path*',
  //       headers: [
  //         {
  //           key: 'Cache-Control',
  //           value: 'public, max-age=31536000, immutable',
  //         },
  //       ],
  //     },
  //     {
  //       source: '/_next/static/:path*',
  //       headers: [
  //         {
  //           key: 'Cache-Control',
  //           value: 'public, max-age=31536000, immutable',
  //         },
  //       ],
  //     },
  //   ];
  // },
};

export default analyzer(nextConfig);
