module.exports = {
  vite: false,
  define: {
    'process.env.ASSER_VERSION': process.env.ASSER_VERSION,
    'process.env.CDN_ENV': process.env.CDN_ENV,
  },
  proxy: {
    '/api': {
      enable: true,
      target: 'https://dev.cpshelp.cn',
    },
  },
  publicPath: process.env.CDN_ENV === 'development' ? 'https://dev.cpshelp.cn' : 'https://mp.cpshelp.cn',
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
