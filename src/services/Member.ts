/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';
import {
  IGetMemberAddQrCodeResData,
  IGetMemberTableItem,
  IGetRoleTableItem,
  IRolePermissionItem,
} from '@/subtree/shared/src/models/Member';
import { IGetUserInfoData } from '../models/User';

// const isDev = process.env.NODE_ENV === 'development';
// const isBuildDev = process.env.CDN_ENV === 'development'; // TODO: 判断条件并不安全，需尽量避免该行为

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

    const result: IResponse<{
      list: IGetMemberTableItem[];
    }> = {
      ...res.data,
      data: {
        ...res.data.data,
      },
    };

    const superAdminItemIdx = result.data.list.findIndex((item) => item.roleName === '超级管理员');
    if (superAdminItemIdx >= 0) {
      result.data.list.unshift(result.data.list.splice(superAdminItemIdx, 1)[0]);
    }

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

    // CONDI: 当前用户的roleName是超级管理员
    const userInfo = await request.get<IResponse<IGetUserInfoData>>('/api/user/info');
    const currentAccountId = userInfo.data.data.accountInfo.id;
    const experienceAccountList = [1, 6, 22, 23, 145, 195];

    if (experienceAccountList.indexOf(currentAccountId) >= 0) {
      // STEP: 新增订单入口
      const findTargetIdx = res.data.data.list.findIndex((item) => item.name === '数据中心');
      if (findTargetIdx >= 0) {
        res.data.data.list[findTargetIdx] = {
          ...res.data.data.list[findTargetIdx],
          child: [
            ...(res.data.data.list[findTargetIdx].child || []),
            ...[
              {
                child: [],
                key: 'union/order',
                name: '订单明细',
                open: true,
              },
              {
                child: [],
                key: 'dataCenter/trade/report',
                name: '交易数据',
                open: true,
              },
            ],
          ],
        };
      }

      // STEP: 新增账号授权类入口
      const findSettingIdx = res.data.data.list.findIndex((item) => item.name === '系统管理');
      if (findSettingIdx >= 0) {
        res.data.data.list[findSettingIdx] = {
          ...res.data.data.list[findSettingIdx],
          child: [
            ...(res.data.data.list[findSettingIdx].child || []),
            ...[
              {
                child: [],
                key: 'union/manage/account',
                name: '推广管理',
                open: true,
              },
              {
                child: [],
                key: 'union/manage/ad',
                name: '推广管理-推广位',
                open: true,
              },
            ],
          ],
        };
      }
    }

    if (userInfo.data.data.roleInfo.name === '超级管理员' && userInfo.data.data.roleInfo.id === roleId) {
      res.data.data.list.push({
        key: 'setting',
        name: '账号管理',
        open: true,
        child: [
          {
            key: 'setting/account',
            name: '账号设置',
            open: true,
            child: [
              {
                key: 'setting/account/edit',
                name: '账号编辑',
                open: true,
              },
            ],
          },
        ],
      });

      // 新增提醒设置入口
      const findSettingIdx = res.data.data.list.findIndex((item) => item.name === '系统管理');
      if (findSettingIdx >= 0) {
        res.data.data.list[findSettingIdx] = {
          ...res.data.data.list[findSettingIdx],
          child: [
            ...(res.data.data.list[findSettingIdx].child || []),
            ...[
              {
                child: [],
                key: 'systemSetting/noticeManage',
                name: '提醒设置',
                open: true,
              },
            ],
          ],
        };
      }
    }

    if (userInfo.data.data.userInfo.isAdmin) {
      const findIdx = res.data.data.list.findIndex((item) => item.name === '消息推送');
      if (findIdx >= 0) {
        res.data.data.list[findIdx] = {
          ...res.data.data.list[findIdx],
          child: res.data.data.list[findIdx].child?.concat({
            // TODO: 行为不合理，如果原先没有child就会出现没有追加的情况
            child: [],
            key: 'messagePush/dialogPush',
            name: '对话能力',
            open: true,
          }),
        };
      }

      // if (isDev || isBuildDev) {

      // }
    }

    // STEP: 新增数据中心入口
    res.data.data.list.push({
      key: 'dataCenter',
      child: [
        {
          key: 'dataCenter/overview/realTime',
          name: '数据概览',
          open: true,
        },
        {
          key: 'dataCenter/official/report',
          name: '公众号数据',
          open: true,
        },
      ],
      open: true,
      name: '数据中心',
    });
    console.log(res.data);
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
