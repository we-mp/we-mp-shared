/* eslint-disable @iceworks/best-practices/recommend-polyfill */
/* eslint-disable @typescript-eslint/no-require-imports */
const axios = require('axios');
const fs = require('fs');
const path = require('path');

function readFileList(dir, filesList = []) {
  const files = fs.readdirSync(dir);
  files.forEach((item) => {
    const fullPath = path.join(dir, item);
    if (fs.statSync(fullPath).isDirectory()) {
      readFileList(path.join(dir, item), filesList);
    } else {
      filesList.push(fullPath);
    }
  });
  return filesList;
}

const Path = 'public/assets.json';
const DepotId = 8500956;

const codingNetApi = new axios.Axios({
  baseURL: 'https://e.coding.net/open-api',
  headers: {
    Authorization: 'token d9370f63dfbc6891ac67fb3c54d2a0ab4f5234c5',
    'Content-Type': 'application/json',
  },
});

async function GetConfig() {
  const res = await codingNetApi.post(
    '',
    JSON.stringify({
      Action: 'DescribeGitFile',
      DepotId,
      Ref: 'master',
      Path,
    }),
  );

  const content = Buffer.from(JSON.parse(res.data).Response.GitFile.Content, 'base64').toString();

  return JSON.parse(content);
}

const getLastCommitId = async () => {
  const { data: commits } = await codingNetApi.post(
    '',
    JSON.stringify({
      Action: 'DescribeGitCommits',
      Ref: 'master',
      DepotId,
      PageSize: 1,
    }),
  );
  return JSON.parse(commits).Response.Commits[0].Sha;
};

async function main({ app, prefix = app }) {
  // STEP: 获取文件列表和当前配置
  const [filesList, currentConfig] = await Promise.all([
    (() => {
      let result = [];
      readFileList(path.resolve('build'), result);
      result = result
        .map((item) => item.replace(path.resolve('build'), ''))
        .filter((item) => !['/favicon.png', '/index.html'].includes(item))
        .map((item) => `${prefix}${item}`);
      return result;
    })(),
    GetConfig(),
  ]);

  currentConfig.apps[app] = filesList;

  // STEP: 提交新文件
  const lastCommitSha = await getLastCommitId();
  await codingNetApi.post(
    '',
    JSON.stringify({
      Action: 'ModifyGitFiles',
      DepotId,
      LastCommitSha: lastCommitSha,
      Message: `Modify ${Path}`,
      Ref: 'master',
      NewRef: '',
      GitFiles: [
        {
          Path,
          Content: JSON.stringify(currentConfig),
        },
      ],
    }),
  );
}

const { app } = Object.fromEntries(process.argv.slice(2).map((item) => item.split('=')));
main({ app });
