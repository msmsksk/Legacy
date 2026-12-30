/** @type {import('next').NextConfig} */
export default {
  // Garante que a ROM vá junto no deploy serverless (ex.: Vercel)
  outputFileTracingIncludes: { "/api/download": ["./private/rom/**"] },
  images: { unoptimized: true },
};
