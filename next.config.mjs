/** @type {import('next').NextConfig} */

// optionenergy.ca and www.optionenergy.ca show only the Option Energy page.
// Plain host names on purpose: Next.js and Vercel read the value as a pattern, and
// an unescaped "." still matches the real host either way.
const ENERGY_HOSTS = ['optionenergy.ca', 'www.optionenergy.ca'];

// Paths that must keep working on the Energy hosts: the Energy page itself, Next.js
// scripts, styles and image optimiser, site media and images, API routes, the robots,
// sitemap and Google verification files, and /.well-known/ (certificate checks).
const ENERGY_KEEP =
  'option-energy$|option-energy/|_next/|media/|images/|api/|\\.well-known/|robots\\.txt$|sitemap\\.xml$|googlee9823022742a4c6e\\.html$';

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'www.optioninc.ca',
      },
    ],
  },

  // Same-domain redirects (not rewrites), so the address bar shows /option-energy and
  // the header and footer switch to Option Energy. optionexcavating.com is untouched.
  async redirects() {
    return ENERGY_HOSTS.flatMap((host) => [
      // optionenergy.ca/  ->  optionenergy.ca/option-energy
      {
        source: '/',
        has: [{ type: 'host', value: host }],
        destination: '/option-energy',
        permanent: true,
      },
      // Any other page on the Energy hosts (about, services, contact, ...) also lands
      // on the Option Energy page. The paths in ENERGY_KEEP are left alone.
      {
        source: `/:path((?!${ENERGY_KEEP}).*)`,
        has: [{ type: 'host', value: host }],
        destination: '/option-energy',
        permanent: true,
      },
    ]);
  },
};

export default nextConfig;
