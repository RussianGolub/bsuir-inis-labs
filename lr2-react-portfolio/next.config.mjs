const api = process.env.PORTFOLIO_API_URL || 'http://127.0.0.1:4108';
const dev = process.env.NODE_ENV === 'development';
const policy = [
  "default-src 'self'",
  "script-src 'self'" + (dev ? " 'unsafe-eval'" : ''),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "connect-src 'self'" + (dev ? ' ws: wss:' : ''),
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "form-action 'self'",
].join('; ');

export default {
  poweredByHeader: false,
  experimental: { cpus: 2 },
  async rewrites() {
    return [{ source: '/api/contact', destination: api + '/api/contact' }];
  },
  async headers() {
    return [{ source: '/:page*', headers: [{ key: 'Content-Security-Policy', value: policy }] }];
  },
};
