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
  publicPath: process.env.CDN_ENV === 'development' ? 'https://dev-static.cpshelp.cn' : 'https://mp-static.cpshelp.cn',
  plugins: [
    [
      'build-plugin-icestark',
      {
        type: 'framework',
        uniqueName: 'frameworkJsonp',
      },
    ],
  ],
  sassLoaderOptions: {
    additionalData: "@import '@/subtree/shared/src/assets/css/com.scss';",
  },
  postcssOptions: {
    plugins: {
      'postcss-plugin-rpx2vw': {},
    },
  },
};
