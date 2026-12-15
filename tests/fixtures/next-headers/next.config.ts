import type { NextConfig } from "next";

// A config of the usual shape: rationale comments, a computed Permissions-Policy, a CSP built from an array, and redirects beside the headers.
const nextConfig: NextConfig = {
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        // HTTPS only, subdomains included
        { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        {
          key: "Permissions-Policy",
          value: ["camera=()", "microphone=()", "geolocation=()"].join(", "),
        },
        {
          key: "Content-Security-Policy",
          value: [
            "frame-ancestors 'self'",
            "base-uri 'self'",
            "form-action 'self'",
          ].join("; "),
        },
      ],
    },
  ],
  redirects: async () => [
    {
      source: "/:path*",
      has: [{ type: "header", key: "host", value: "^www\\.example\\.com$" }],
      destination: "https://example.com/:path*",
      permanent: true,
    },
  ],
};

export default nextConfig;
