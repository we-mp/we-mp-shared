import request from '@/libs/request';

export default class {
  async authOfficial(code: string) {
    const res = await request.get('/api/wx/auth/callback', {
      params: {
        code,
      },
    });

    return res.data;
  }
}
