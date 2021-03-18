import request from '@/libs/request';

export default class {
  async set(masterId: number, slaveIds: number[]) {
    await request.post('/api/official_account/relation/insert', {
      masterId,
      slaveIds,
    });
  }

  async cancelGroup(masterId: number) {
    await request.post('/api/official_account/relation/insert', {
      masterId,
      slaveIds: [],
    });
  }

  async check(id: number) {
    return (await request.put(`/api/official_account/relation/check/${id}`)).data;
  }
}
