import request from '@/libs/request';

export default class {
  async authOfficial(authCode: string) {
    const res = await request.get('/api/wx/auth/callback', {
      params: {
        authCode,
      },
    });

    return res.data;
  }
}
