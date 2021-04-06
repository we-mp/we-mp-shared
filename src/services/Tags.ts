import request from '@/libs/request';

export default class {
  async add(officialId: number, tagName: string) {
    const res = await request.post('/api/tag/insert', {
      officialId,
      name: tagName,
    });
    return res.data;
  }
}
