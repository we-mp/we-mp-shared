module.exports = {
  define: {
    'process.env.ASSER_VERSION': JSON.stringify(process.env.ASSER_VERSION),
    'process.env.CDN_ENV': JSON.stringify(process.env.CDN_ENV),
  },
  hash: 'contenthash',
  proxy: {
    '/api': {
      enable: true,
      target: 'https://dev.isairdrop.top',
    },
  },
  publicPath: 'https://dev-static.isairdrop.top',
  plugins: [
    [
      'build-plugin-icestark',
      {
        uniqueName: 'frameworkJsonp',
      },
    ],
  ],
  sassLoaderOptions: {
    additionalData: "@import '~@/subtree/shared/src/assets/css/com.scss';",
  },
};
