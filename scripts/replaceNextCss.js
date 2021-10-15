const fs = require('fs');
const path = require('path');

const filePath = 'node_modules/@alifd/next/dist/next.var.min.css';
const outputFilePath = 'src/subtree/shared/src/assets/css/next.min.scss';

const file = fs.readFileSync(filePath);

const replaceArr = [
  {
    reg: /#5584ff\)/gim,
    value: '#2254f4)',
  },
  {
    reg: /#333\)/gim,
    value: '#37352f)',
  },
  {
    reg: /#666\)/gim,
    value: '#4e565d)',
  },
  {
    reg: /#999\)/gim,
    value: '#9ca0a9)',
  },
];

try {
  let result = file.toString();
  replaceArr.forEach((item) => {
    result = result.replace(item.reg, item.value);
  });

  fs.writeFileSync(outputFilePath, result);
} catch (err) {
  console.log(err.message.substring(0, 100));
}
