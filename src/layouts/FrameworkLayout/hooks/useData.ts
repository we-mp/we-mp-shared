import { useState } from 'react';
import { usePersistFn } from 'cool-hooks';

import services from '@/services';

import UserStore from '@/subtree/shared/src/store/User';
import officialAccountStore from '@/subtree/shared/src/store/OfficialAccount';

import tokenHelper from '@/libs/token';

export default () => {
  const [hasInit, setHasInit] = useState(false);
  const userStoreDispatcher = UserStore.useDispatcher();
  const officialAccountDispatcher = officialAccountStore.useDispatcher();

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
        // STEP: 初始化用户信息
        userStoreDispatcher.initUserInfo(),
        // STEP: 初始化公众号信息
        officialAccountDispatcher.initData(),
      ]);
    }

    setHasInit(true);
  });

  return {
    hasInit,
    initData,
  };
};
