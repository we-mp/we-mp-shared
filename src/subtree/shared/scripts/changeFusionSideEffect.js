'use strict';

const fs = require('fs');
const path = require('path');

// const file = path.join(__dirname, '../../../../node_modules/@alifd/next/package.json');
const file = 'node_modules/@alifd/next/package.json';

const data = JSON.parse(fs.readFileSync(file));
data.sideEffects = ['dist/*'];

fs.writeFileSync(file, JSON.stringify(data, null, 4));
