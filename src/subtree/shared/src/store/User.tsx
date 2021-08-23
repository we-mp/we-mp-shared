import { useImmerState } from 'cool-hooks';
import React, { createContext, PropsWithChildren, useContext, useMemo } from 'react';

import services from '@/services';
import { IGetUserInfoData, IUserInfo } from '@/subtree/shared/src/models/User';

// Libs
import catchAndShowError from '../libs/catchAndShowError';
import tokenHelper from '@/libs/token';
import axios from 'axios';
import { IRolePermissionItem } from '../models/Member';

interface IStoreState {
  userInfo: IUserInfo;
  permissionInfo: {
    list: IRolePermissionItem[];
  };
}

interface IStoreDispatcher {
  initUserInfo: () => Promise<IUserInfo>;
  initPermissionInfo: (roleId: number) => void;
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
    },
  },
  permissionInfo: {
    list: [],
  },
};

const initialDispatcher: IStoreDispatcher = {
  initUserInfo: async () => ({ ...initialState.userInfo }),
  initPermissionInfo: () => {},
};

const stateCtx = createContext<IStoreState>(initialState);
const dispatcherCtx = createContext<IStoreDispatcher>(initialDispatcher);
const Provider = ({ children }: PropsWithChildren<{}>) => {
  const [state, setState] = useImmerState(initialState);
  const dispatcher = useMemo(() => {
    async function initUserInfo() {
      let result: IUserInfo = { ...initialState.userInfo };

      try {
        const res = await services.user.getUserInfo();

        if (res.data.isAdmin) {
          // STEP: 获取adminCode
          window.localStorage.setItem('adminCode', tokenHelper.token);
        }

        // STEP: 显示管理员
        const localAdminCode = window.localStorage.getItem('adminCode');
        if (localAdminCode) {
          // STEP: 临时请求接口进行校验
          const { data: isAdminModeRes } = await axios.get<IResponse<IGetUserInfoData>>('/api/user/info', {
            headers: {
              Authorization: `Bearer ${localAdminCode}`,
            },
          });

          if (isAdminModeRes.data.userInfo.isAdmin) {
            // STEP: 标记为管理员模式
            // eslint-disable-next-line require-atomic-updates
            res.data.isAdminMode = true;
          }
        }

        setState((draft) => {
          draft.userInfo = res.data;
        });

        result = res.data;

        console.log('2', res.data);
      } catch (err) {
        catchAndShowError(err);
      }
      return result;
    }

    async function initPermissionInfo(roleId: number) {
      try {
        const res = await services.member.getRolePermissionList(roleId);
        setState((draft) => {
          draft.permissionInfo.list = res.data.list;
        });
      } catch (err) {
        catchAndShowError(err);
      }
    }

    return {
      initUserInfo,
      initPermissionInfo,
    };
  }, [setState]);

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
