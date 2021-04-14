module.exports = ({ context, onGetWebpackConfig }) => {
  onGetWebpackConfig((config) => {
    config.resolve.alias.set('rax', 'react');
    config.resolve.alias.set('rax-dom', 'react-dom');
    // config.resolve.alias.set('../../../rax-dom', 'react-dom');
    // config.resolve.alias.set('../../../rax/lib/compat', 'react');
  });
};
