const convertImgUrl = (url?: string) => {
  if (!url) return '';

  if (url.includes('_1.')) {
    // CONDI: url后缀标记'_1'的为avif格式,部分浏览器不支持,需要转换为jpg
    return `${url}?x-oss-process=image/resize,w_320,m_lfit`;
  }

  if (url.includes('kq-material.cpshelp.cn')) {
    return `${url}?x-oss-process=image/resize,w_320,m_lfit`;
  }

  return url;
};
export default convertImgUrl;
