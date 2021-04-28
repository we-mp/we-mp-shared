import request from '@/libs/request';
import {  IOfficialRelationCheckResult } from '../models/OfficialAccount';

export default class {
  /** @deprecated 已废弃 */
  async set(masterId: number, slaveIds: number[]) {
    await request.post('/api/official_account/relation/insert', {
      masterId,
      slaveIds,
    });
  }

  async addLink(masterId: number, slaveIds: number[]) {
    await request.post('/api/official_account/relation/insert', {
      masterId,
      slaveIds,
    });
  }

  async cancelGroup(masterId: number) {
    await request.delete(`/api/official_account/relation/delete/${masterId}`);
  }

  async check(id: number) {
    return (await request.put<IResponse<IOfficialRelationCheckResult>>(`/api/official_account/relation/check/${id}`))
      .data;
  }

  async changeMaster(oldMasterId: number, newMasterId: number) {
    return (
      await request.put('/api/official_account/relation/adjustment', {
        oldMasterId,
        newMasterId,
      })
    ).data;
  }

  async cancel(masterId: number, slaveId: number) {
    return (
      await request.put('/api/official_account/relation/cancel', {
        masterId,
        slaveId,
      })
    ).data;
  }
}
