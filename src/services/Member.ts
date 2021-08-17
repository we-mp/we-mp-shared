/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';
import {
  IGetMemberAddQrCodeResData,
  IGetMemberTableItem,
  IGetRoleTableItem,
  IRolePermissionItem,
} from '@/subtree/shared/src/models/Member';

export default class {
  async getQrCode() {
    const res = await request.get<IResponse<IGetMemberAddQrCodeResData>>('/api/account/auth/wx_qr_code');
    return res.data;
  }

  async getQrCodeStatus(url: string) {
    const res = await request.get<IResponse<{ userId: number }>>(url);
    return res.data;
  }

  async add(roleId: number, userId: number) {
    const res = await request.post('/api/role/user/bind', {
      roleId,
      userId,
    });
    return res.data;
  }

  async getMemberList(accountId: number) {
    const res = await request.get<
      IResponse<{
        list: IGetMemberTableItem[];
      }>
    >('/api/role/user/find_user_role', {
      params: {
        account_id: accountId,
      },
    });
    return res.data;
  }

  async getRoleList(accountId: number) {
    const res = await request.get<
      IResponse<{
        list: IGetRoleTableItem[];
      }>
    >('/api/role/user/find_role', {
      params: {
        account_id: accountId,
      },
    });
    return res.data;
  }

  async deleteRole(roleId: number, userId: number, accountId: number) {
    const res = await request.post('/api/role/user/delete_user_role', {
      roleId,
      userId,
      accountId,
    });
    return res.data;
  }

  async getRolePermissionList(roleId: number): Promise<IResponse<{ list: IRolePermissionItem[] }>> {
    const res = await request.get<IResponse<{ list: IRolePermissionItem[] }>>('/api/role/user/find_role_permission', {
      params: {
        role_id: roleId,
      },
    });
    return res.data;
  }

  async changeRole(roleId: number, userId: number, oldRoleId: number) {
    const res = await request.post('/api/role/user/change_user_role', {
      roleId,
      userId,
      oldRoleId,
    });
    return res.data;
  }
}
