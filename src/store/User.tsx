import { useImmerState } from 'cool-hooks';
import React, { createContext, PropsWithChildren, useContext, useMemo, useEffect } from 'react';
import { store as starkStore } from '@ice/stark-data';

import services from '@/services';
import { EUserVipStatus, IUserInfo, VipType } from '@/subtree/shared/src/models/User';

// Libs
import catchAndShowError from '../libs/catchAndShowError';

import { IRolePermissionItem } from '../models/Member';

export interface IStoreState {
  userInfo: IUserInfo;
  permissionInfo: {
    list: IRolePermissionItem[];
    openTrueKeyList: string[];
  };
  vipPackageInfo: {
    maxPrice: number;
    unitPrice: number;
  };
}

interface IStoreDispatcher {
  initUserInfo: () => Promise<IUserInfo>;
  initPermissionInfo: (roleId: number) => Promise<{ list: IRolePermissionItem[] }>;
}

const initialState: IStoreState = {
  userInfo: {
    id: 0,
    headImgUrl: '',
    nickname: '',
    isAdmin: false,
    isAdminMode: false,
    experienceFunctions: [],
    isSuperAdmin: false,
    roleInfo: {
      id: 0,
      name: '',
      headImgUrl: '',
    },
    accountInfo: {
      id: 0,
      nickname: '',
      headImgUrl: '',
      phone: '',
    },
    vipInfo: {
      expireTime: 0,
      status: EUserVipStatus.NORMAL,
      officialNum: 0,
      curYearlyFeed: 0,
      curYearlyRemainDay: 0,
      remainDay: 0,
      isExperience: false,
      type: VipType.EXPERIENCE,
      records: [],
    },
  },
  permissionInfo: {
    list: [],
    openTrueKeyList: [],
  },
  vipPackageInfo: {
    maxPrice: 9999,
    unitPrice: 666,
  },
};

const initialDispatcher: IStoreDispatcher = {
  initUserInfo: async () => ({ ...initialState.userInfo }),
  initPermissionInfo: async () => ({ ...initialState.permissionInfo }),
};

function getOpenTrueKeyList(list: IRolePermissionItem[]): string[] {
  return list.reduce(
    (pre, item) => [
      ...pre,
      ...(item.open === true ? [item.key] : []),
      ...(item.child ? getOpenTrueKeyList(item.child) : []),
    ],
    [],
  );
}

function flatMapPermissionItems(items: IRolePermissionItem[]): Array<[string, boolean]> {
  return items.flatMap((item) => [[item.key, item.open], ...(item.child ? flatMapPermissionItems(item.child) : [])]);
}

const stateCtx = createContext<IStoreState>(initialState);
const dispatcherCtx = createContext<IStoreDispatcher>(initialDispatcher);
const Provider = ({ children }: PropsWithChildren<{}>) => {
  const [state, setState] = useImmerState(initialState);
  const dispatcher = useMemo(() => {
    async function initUserInfo() {
      let result: IUserInfo = { ...initialState.userInfo };

      try {
        const res = await services.user.getUserInfo();

        setState((draft) => {
          const { vipPackageInfo, ...userInfo } = res.data;
          draft.userInfo = userInfo;
          draft.vipPackageInfo = vipPackageInfo;
        });

        result = res.data;
      } catch (err) {
        catchAndShowError(err);
      }
      return result;
    }

    async function initPermissionInfo(roleId: number) {
      let result: { list: IRolePermissionItem[] } = { ...initialState.permissionInfo };

      try {
        const res = await services.member.getRolePermissionList(roleId);
        setState((draft) => {
          draft.permissionInfo.list = res.data.list;
          draft.permissionInfo.openTrueKeyList = getOpenTrueKeyList(res.data.list);
        });

        result = res.data;
      } catch (err) {
        catchAndShowError(err);
      }

      starkStore.set('auth', {
        hasInit: true,
        ...Object.fromEntries(flatMapPermissionItems(result.list)),
      });
      return result;
    }

    return {
      initUserInfo,
      initPermissionInfo,
    };
  }, [setState]);

  useEffect(() => {
    starkStore.set('user', state);
  }, [state]);
  return (
    <stateCtx.Provider value={state}>
      <dispatcherCtx.Provider value={dispatcher}>{children}</dispatcherCtx.Provider>
    </stateCtx.Provider>
  );
};

const UserStore = {
  useState: () => useContext(stateCtx),
  useDispatcher: () => useContext(dispatcherCtx),
  Provider,
};

export default UserStore;
