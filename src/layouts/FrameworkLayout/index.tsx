import React, { useEffect } from 'react';

import UserStore from '@/subtree/shared/src/store/User';
import OfficialAccountStore from '@/subtree/shared/src/store/OfficialAccount';
import WalletStore from '@/subtree/shared/src/store/Wallet';

// Comps
import BasicLayout from '../BasicLayout';

// hooks
import useApp from '@/hooks/useApp';
import useInitData from './hooks/useInitData';
import { Loading, Overlay } from '@cool/cool-ui';

function FrameworkLayout({ pathname, children }: { children: React.ReactNode; pathname: string }) {
  // STEP: 配置应用监听
  useApp();

  // STEP: 加载数据
  const { initData, hasInit } = useInitData();
  useEffect(() => {
    initData();
  }, [initData]);

  if (!hasInit) {
    return (
      <Overlay align="cc cc" visible>
        <Loading />
      </Overlay>
    );
  }

  return <BasicLayout pathname={pathname}>{children}</BasicLayout>;
}

export default (props: { children: React.ReactNode; pathname: string }) => {
  return (
    <UserStore.Provider>
      <WalletStore.Provider>
        <OfficialAccountStore.Provider>
          <FrameworkLayout {...props} />
        </OfficialAccountStore.Provider>
      </WalletStore.Provider>
    </UserStore.Provider>
  );
};
