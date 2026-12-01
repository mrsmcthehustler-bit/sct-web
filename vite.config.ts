import { defineConfig, type ProxyOptions } from 'vite';
import react from '@vitejs/plugin-react';

const sharedProxy: Record<string, string | ProxyOptions> = {
  '/api/proxy/ctrader-token': {
    target: 'https://openapi.ctrader.com',
    changeOrigin: true,
    secure: true,
    rewrite: (path) => path.replace(/^\/api\/proxy\/ctrader-token/, '/apps/token'),
    headers: {
      Accept: 'application/json',
      'User-Agent': 'SCT-Quotes-Web/5.40',
    },
  },
  '/api/proxy/ctrader-api': {
    target: 'https://api.ctrader.com',
    changeOrigin: true,
    secure: true,
    rewrite: (path) => path.replace(/^\/api\/proxy\/ctrader-api/, ''),
    headers: {
      Accept: 'application/json',
      'User-Agent': 'SCT-Quotes-Web/5.40',
    },
  },
  '/api/proxy/ff-calendar': {
    target: 'https://nfs.faireconomy.media',
    changeOrigin: true,
    secure: true,
    rewrite: (path) => path.replace(/^\/api\/proxy\/ff-calendar/, '/ff_calendar_thisweek.json'),
    headers: {
      Accept: 'application/json',
      'User-Agent': 'Mozilla/5.0 (compatible; SCT-Quotes/5.40)',
    },
  },
  '/api/proxy/yahoo': {
    target: 'https://query1.finance.yahoo.com',
    changeOrigin: true,
    secure: true,
    rewrite: (path) => path.replace(/^\/api\/proxy\/yahoo/, ''),
    headers: {
      Accept: 'application/json',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    },
  },
  '/api/proxy/swissquote': {
    target: 'https://forex-data-feed.swissquote.com',
    changeOrigin: true,
    secure: true,
    rewrite: (path) => path.replace(/^\/api\/proxy\/swissquote/, ''),
    headers: {
      Accept: 'application/json',
      'User-Agent': 'SCT-Quotes-Web/5.40',
    },
  },
  '/api/proxy/coinbase': {
    target: 'https://api.exchange.coinbase.com',
    changeOrigin: true,
    secure: true,
    rewrite: (path) => path.replace(/^\/api\/proxy\/coinbase/, ''),
    headers: {
      Accept: 'application/json',
      'User-Agent': 'SCT-Quotes-Web/5.40',
    },
  },
};

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: sharedProxy,
  },
  preview: {
    port: 4173,
    proxy: sharedProxy,
  },
  test: {
    environment: 'jsdom',
    globals: true,
  },
});
