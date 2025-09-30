import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./lib/getRequestConfig.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
   reactStrictMode: true, 
};

export default withNextIntl(nextConfig);