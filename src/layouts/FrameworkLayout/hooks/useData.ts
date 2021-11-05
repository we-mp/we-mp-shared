import { useState } from 'react';
import { usePersistFn } from 'cool-hooks';

import services from '@/services';

import UserStore from '@/subtree/shared/src/store/User';
import officialAccountStore from '@/subtree/shared/src/store/OfficialAccount';

import tokenHelper from '@/libs/token';
import report from '@/libs/report';
import WalletStore from '@/subtree/shared/src/store/Wallet';

export default () => {
  const [hasInit, setHasInit] = useState(false);
  const userStoreDispatcher = UserStore.useDispatcher();
  const officialAccountDispatcher = officialAccountStore.useDispatcher();
  const walletDispatcher = WalletStore.useDispatcher();

  const handleSyncOfficialAccountsLinkMiniProgram = usePersistFn(() => {
    services.miniProgram.syncAll();
  });

  const initData = usePersistFn(async ({ isInIgnoreAuthPath = false }: { isInIgnoreAuthPath?: boolean } = {}) => {
    // STEP: 初始化token
    await tokenHelper.initToken();

    if (isInIgnoreAuthPath) {
      //
    } else {
      // STEP: 加载所有数据
      await Promise.all([
        // STEP: 同步所有小程序
        handleSyncOfficialAccountsLinkMiniProgram(),
        (async () => {
          // STEP: 初始化用户信息
          const userInfo = await userStoreDispatcher.initUserInfo();

          // STEP: 加载权限信息
          if (userInfo.roleInfo && userInfo.roleInfo.id) {
            userStoreDispatcher.initPermissionInfo(userInfo.roleInfo.id);
          }

          // STEP: 设置上报的user信息
          report.setUserId(userInfo.accountInfo.id);
        })(),
        // STEP: 初始化公众号信息
        officialAccountDispatcher.initData(),
        // STEP: 初始化钱包信息
        walletDispatcher.initData(),
      ]);
    }

    setHasInit(true);
  });

  return {
    hasInit,
    initData,
  };
};
