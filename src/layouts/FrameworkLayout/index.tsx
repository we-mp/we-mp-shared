import React, { useEffect } from 'react';

import UserStore from '@/subtree/shared/src/store/User';
import OfficialAccountStore from '@/subtree/shared/src/store/OfficialAccount';

// Comps
import BasicLayout from '../BasicLayout';

// hooks
import { useCool } from '@/hooks/useCool';
import useInitData from './hooks/useInitData';
import useIgnoreAuthPath from '@/subtree/shared/src/hooks/useIgnoreAuthPath';

const useInit = () => {
  const [isInIgnoreAuthPath] = useIgnoreAuthPath();
  const { hasInit, initData } = useInitData();

  useEffect(() => {
    initData({ isInIgnoreAuthPath });
  }, [initData, isInIgnoreAuthPath]);

  return {
    hasInit,
  };
};

function FrameworkLayout({ pathname, children }: { children: React.ReactNode; pathname: string }) {
  // STEP: 加载数据
  const { hasInit } = useInit();

  // STEP: 配置应用监听
  useCool();

  return (
    <BasicLayout pathname={pathname} hasInit={hasInit}>
      {children}
    </BasicLayout>
  );
}

export default (props: { children: React.ReactNode; pathname: string }) => {
  return (
    <UserStore.Provider>
      <OfficialAccountStore.Provider>
        <FrameworkLayout {...props} />
      </OfficialAccountStore.Provider>
    </UserStore.Provider>
  );
};
