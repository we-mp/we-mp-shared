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

// GitHub 仓库配置
const OWNER = 'we-mp';
const REPO = 'we-mp-main';
const FILE_PATH = 'public/assets.json';
const BRANCH = process.env.BRANCH || 'master';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || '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';

const githubApi = axios.create({
  baseURL: 'https://api.github.com',
  headers: {
    Authorization: `Bearer ${GITHUB_TOKEN}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  },
});

/**
 * 获取 assets.json 的内容和文件的 sha
 */
async function getConfig() {
  const res = await githubApi.get(`/repos/${OWNER}/${REPO}/contents/${FILE_PATH}`, {
    params: { ref: BRANCH },
  });

  const { content, sha } = res.data;
  const decodedContent = Buffer.from(content, 'base64').toString('utf8');

  return {
    config: JSON.parse(decodedContent),
    sha,
  };
}

/**
 * 将更新后的内容写回 GitHub 仓库
 */
async function updateConfig(newConfig, sha) {
  const encodedContent = Buffer.from(JSON.stringify(newConfig, null, 2)).toString('base64');

  await githubApi.put(`/repos/${OWNER}/${REPO}/contents/${FILE_PATH}`, {
    message: `Modify ${FILE_PATH}`,
    content: encodedContent,
    sha, // 必须携带上一次获取到的 blob sha
    branch: BRANCH,
  });
}

async function main({ app, prefix = app }) {
  if (!app) {
    console.error('请提供 app 参数，例如: node updateAssetsJson.js app=xxx');
    process.exit(1);
  }

  // STEP 1: 获取构建文件列表 & 获取当前远程配置
  const [filesList, { config: currentConfig, sha }] = await Promise.all([
    (() => {
      let result = [];
      readFileList(path.resolve('build'), result);
      result = result
        .map((item) => item.replace(path.resolve('build'), ''))
        .filter((item) => !['/favicon.png', '/index.html'].includes(item))
        .map((item) => `${prefix}${item}`);
      return result;
    })(),
    getConfig(),
  ]);

  currentConfig.apps = currentConfig.apps || {};
  currentConfig.apps[app] = filesList;

  // STEP 2: 提交更新到 GitHub
  await updateConfig(currentConfig, sha);
  console.log(`成功更新 ${OWNER}/${REPO} 的 ${FILE_PATH}`);
}

const { app } = Object.fromEntries(process.argv.slice(2).map((item) => item.split('=')));
main({ app }).catch((err) => {
  console.error('更新失败:', err?.response?.data || err.message);
  process.exit(1);
});
