import axios from 'axios';

export default class {
  token = '';
  _searchParams: URLSearchParams;

  get searchParams() {
    return this._searchParams;
  }

  set searchParams(payload: URLSearchParams) {
    this._searchParams = payload;
  }

  preInitToken() {
    const refreshToken = this.searchParams.get('refresh_token');
    if (refreshToken === 'true') {
      this.clearToken();
      this.searchParams.delete('refresh_token');
      location.search = `?${this.searchParams.toString()}`;
    }
    return false;
  }

  async initToken() {
    // eslint-disable-next-line @iceworks/best-practices/recommend-polyfill
    this.searchParams = new URLSearchParams(location.search.replace('?', ''));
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
    localStorage.setItem('token', `"${token}"`);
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
    localStorage.removeItem('token');
  }

  async getCustomToken() {
    return '';
  }

  private async getDebugToken() {
    const debugId = this.searchParams.get('debug_id');
    const debugCode = this.searchParams.get('debug_code');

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
    return this.searchParams.get('token');
  }

  private getTokenFromLocalStorage() {
    let token = '';
    // STEP: 从localStorage中获取
    const tokenFromLocalStorage = localStorage.getItem('token');
    if (tokenFromLocalStorage) return JSON.parse(tokenFromLocalStorage);

    const tokenObjFromLocalStorage = JSON.parse(localStorage.getItem('tokenInfo') ?? '{}');
    if (tokenObjFromLocalStorage.default) {
      token = tokenObjFromLocalStorage.default.token;
    }
    return token;
  }
}
