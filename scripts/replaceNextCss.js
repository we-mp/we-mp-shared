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
    value: '#2f2f41)',
  },
  {
    reg: /#666\)/gim,
    value: '#4e5969)',
  },
  {
    reg: /#999\)/gim,
    value: '#9ca0a9)',
  },
  {
    reg: /border:16px solid #f7f8fa;/gim,
    value: ';',
  },
  {
    reg: /border-right-color:#f7f8fa;/gim,
    value: ';',
  },
  {
    reg: /border:16px solid transparent;/gim,
    value: ';',
  },
  {
    reg: /border:16px solid #dee8ff;/gim,
    value: ';',
  },
  {
    reg: /border-right-color:#dee8ff;/gim,
    value: ';',
  },
  {
    reg: /border:16px solid #5584ff;/gim,
    value: ';',
  },
  {
    reg: /border-right-color:#5584ff;/gim,
    value: ';',
  },
  // {
  //   reg: /border:(.+)px solid #(.+);/gim,
  //   value: ';',
  // },
  // {
  //   reg: /border-right-color:#(.+);/gim,
  //   value: ';',
  // },
  // {
  //   reg: /border:(.)px solid (.{7});border:var/gim,
  //   value: ';border:var',
  // },
  // {
  //   reg: /border:(.)px solid transparent;/gim,
  //   value: ';',
  // },
  // {
  //   reg: /border-top-color:transparent;/gim,
  //   value: ';',
  // },
  // {
  //   reg: /border-left-color:transparent\}/gim,
  //   value: '}',
  // },
  // {
  //   reg: /border-right-color:transparent\}/gim,
  //   value: '}',
  // },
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
