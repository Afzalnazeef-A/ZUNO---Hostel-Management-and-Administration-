import type { NextConfig } from "next";

// FIX #22: HTTP Security Headers
const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on'
  },
  {
    // Prevents clickjacking attacks
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN'
  },
  {
    // Prevents MIME-type sniffing
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
  {
    // Referrer policy: only send origin on cross-origin requests
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin'
  },
  {
    // Permissions Policy: restrict sensitive APIs
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=()'
  },
  {
    // HSTS: 1 year with subdomains (activate only after HTTPS is confirmed)
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains'
  },
  {
    // Content Security Policy
    // Allows: same-origin scripts, Google Fonts, data URIs for images
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'", // unsafe-eval needed for Next.js dev; tighten in production
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: blob:",
      "connect-src 'self' https://*.supabase.co wss://*.supabase.co",
      "frame-ancestors 'none'",
    ].join('; ')
  }
];

const nextConfig: NextConfig = {
  // FIX #22: Apply security headers to all routes
  async headers() {
    return [
      {
        // Apply to all pages
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },

  // Suppress Next.js default powered-by header
  poweredByHeader: false,

  images: {
    // Allow loading images from any configured Supabase project storage
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
    ],
  },
};

export default nextConfig;
