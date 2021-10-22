module.exports = {
  vite: false,
  define: {
    'process.env.ASSER_VERSION': process.env.ASSER_VERSION,
    'process.env.CDN_ENV': process.env.CDN_ENV,
  },
  hash: 'contenthash',
  proxy: {
    '/api': {
      enable: true,
      target: 'https://dev.isairdrop.top',
    },
  },
  publicPath:
    process.env.CDN_ENV === 'development' ? 'https://dev-static.isairdrop.top' : 'https://open-static.isairdrop.top',
  plugins: [
    [
      'build-plugin-icestark',
      {
        uniqueName: 'frameworkJsonp',
      },
    ],
  ],
  sassLoaderOptions: {
    additionalData: "@import '@/subtree/shared/src/assets/css/com.scss';",
  },
};
