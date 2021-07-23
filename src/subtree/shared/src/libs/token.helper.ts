import axios from 'axios';
import queryString from 'querystring';

export default class {
  token = '';

  get searchArray() {
    return queryString.parse(location.search.replace('?', ''));
  }

  preInitToken() {
    return false;
  }

  async initToken() {
    if (this.token) return;
    if (this.preInitToken()) return;

    let token = '';

    const tokenSources = [
      this.getTokenFromLocalStorage,
      this.getTokenFromSearch,
      this.getDebugToken,
      this.getCustomToken,
    ];

    for (let i = 0; i < tokenSources.length; i += 1) {
      // eslint-disable-next-line no-await-in-loop
      token = (await tokenSources[i].call(this)) ?? '';
      if (token) break;
    }

    this.saveToken(token);
  }

  saveToken(token: string) {
    if (!token) return;
    this.token = token;

    // STEP: 储存到本地
    localStorage.setItem(
      'tokenInfo',
      JSON.stringify({
        default: {
          token,
        },
      }),
    );
  }

  clearToken() {
    this.token = '';

    localStorage.removeItem('tokenInfo');
  }

  async getCustomToken() {
    return '';
  }

  private async getDebugToken() {
    const { debug_id: debugId, debug_code: debugCode } = this.searchArray;

    if (!debugId || !debugCode) return '';

    try {
      // STEP: 获取debugToken
      const res = await axios.get<{ data: { token: string } }>('/api/token/debug', {
        params: {
          user_id: debugId,
          code: debugCode,
        },
      });

      return res.data.data.token;
    } catch {
      return '';
    }
  }

  private getTokenFromSearch() {
    return this.searchArray.token;
  }

  private getTokenFromLocalStorage() {
    let token = '';
    // STEP: 从localStorage中获取
    const tokenFromLocalStorage = JSON.parse(localStorage.getItem('tokenInfo') ?? '{}');
    if (tokenFromLocalStorage.default) {
      token = tokenFromLocalStorage.default.token;
    }
    return token;
  }
}
