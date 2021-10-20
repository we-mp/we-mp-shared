const { getESLintConfig } = require('@iceworks/spec');

const iceConfig = getESLintConfig('react-ts');

iceConfig.rules = iceConfig.rules || {};
iceConfig.rules['no-param-reassign'] = ['error', { props: true, ignorePropertyModificationsForRegex: ['^draft'] }];

// https://www.npmjs.com/package/@iceworks/spec
module.exports = iceConfig;
